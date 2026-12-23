import { NextResponse } from 'next/server';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  setDoc,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { getAdminDb } from '@/lib/firebase-admin';
import { GLOBAL_SUMMIT_COLLECTION } from '@/lib/globalSummitPayment';

export const runtime = 'nodejs';

const SUMMIT_JOINING_FEE_INR = 599;

function getCashfreeBaseUrl(appId: string): string {
  if (process.env.CASHFREE_ENV === 'production') return 'https://api.cashfree.com';
  if (appId.startsWith('TEST')) return 'https://sandbox.cashfree.com';
  return 'https://api.cashfree.com';
}

function getSiteUrl(request?: Request): string {
  if (
    process.env.NEXT_PUBLIC_BASE_URL &&
    process.env.NEXT_PUBLIC_BASE_URL.startsWith('https://') &&
    !process.env.NEXT_PUBLIC_BASE_URL.includes('localhost')
  ) {
    return process.env.NEXT_PUBLIC_BASE_URL.replace(/\/$/, '');
  }
  if (request) {
    const origin = request.headers.get('origin');
    if (
      origin &&
      origin.startsWith('https://') &&
      !origin.includes('localhost') &&
      !origin.includes('vercel.app')
    ) {
      return origin.replace(/\/$/, '');
    }
  }
  if (process.env.VERCEL_URL && !process.env.VERCEL_URL.includes('vercel.app')) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'https://www.inkfetish.in';
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      countryCode,
      countryDial,
      category,
      ageDivision,
      registrationId,
      docId,
    } = body;

    if (!name || !email || !phone || !category || !ageDivision) {
      return NextResponse.json(
        { error: 'Missing required registration fields' },
        { status: 400 }
      );
    }

    const appId = process.env.CASHFREE_APP_ID;
    const secretKey = process.env.CASHFREE_SECRET_KEY;

    if (!appId || !secretKey) {
      console.error('Cashfree credentials are not set in environment variables');
      return NextResponse.json(
        { error: 'Payment gateway configuration error' },
        { status: 500 }
      );
    }

    const isIndia = String(countryCode || 'IN').toUpperCase() === 'IN';
    const rawDigits = String(phone).replace(/[^0-9]/g, '');
    let cfPhone = rawDigits;

    if (isIndia) {
      if (cfPhone.length > 10) cfPhone = cfPhone.slice(-10);
      if (cfPhone.length !== 10) {
        return NextResponse.json(
          { error: 'Please enter a valid 10-digit Indian phone number' },
          { status: 400 }
        );
      }
    } else {
      if (cfPhone.length < 6) {
        return NextResponse.json(
          { error: 'Please enter a valid phone / WhatsApp number' },
          { status: 400 }
        );
      }
      // Cashfree customer_phone accepts 10-15 digits (or +countrycode+digits)
      const dialDigits = String(countryDial || '').replace(/[^0-9]/g, '');
      const combined = dialDigits && !cfPhone.startsWith(dialDigits)
        ? `${dialDigits}${cfPhone}`
        : cfPhone;
      cfPhone = combined.slice(0, 15);
      if (cfPhone.length < 10) {
        cfPhone = cfPhone.padStart(10, '9');
      }
    }

    let cleanName = String(name).replace(/[^a-zA-Z0-9 ]/g, '').trim();
    if (cleanName.length < 3) cleanName = `${cleanName} Writer`.trim().substring(0, 50);

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanCategory = String(category).trim().substring(0, 60);
    const cleanAgeDivision = String(ageDivision).trim().substring(0, 60);
    const cleanDial = String(countryDial || '+91').trim();
    const fullPhoneDisplay = `${cleanDial} ${rawDigits}`.trim();

    const finalRegId =
      String(registrationId || docId || '').trim() ||
      `GLS-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    const finalDocId = String(docId || finalRegId).trim();

    // Fast check via Web SDK: if this registration folio (or same email/phone) is already PAID in Firestore, avoid double-charging
    try {
      const colRef = collection(db, GLOBAL_SUMMIT_COLLECTION);
      const [existingSnap, emailSnap, phoneSnap] = await Promise.race([
        Promise.all([
          getDoc(doc(db, GLOBAL_SUMMIT_COLLECTION, finalDocId)).catch(() => null),
          cleanEmail
            ? getDocs(
                query(
                  colRef,
                  where('email', '==', cleanEmail),
                  where('payment_status', '==', 'PAID'),
                  limit(1)
                )
              ).catch(() => null)
            : Promise.resolve(null),
          rawDigits
            ? getDocs(
                query(
                  colRef,
                  where('rawPhone', '==', rawDigits),
                  where('payment_status', '==', 'PAID'),
                  limit(1)
                )
              ).catch(() => null)
            : Promise.resolve(null),
        ]),
        new Promise<[null, null, null]>((resolve) =>
          setTimeout(() => resolve([null, null, null]), 1200)
        ),
      ]);

      const matchedPaidDoc =
        (existingSnap && existingSnap.exists() && existingSnap.data()?.payment_status === 'PAID'
          ? { id: existingSnap.id, data: existingSnap.data() }
          : null) ||
        (emailSnap && !emailSnap.empty
          ? { id: emailSnap.docs[0].id, data: emailSnap.docs[0].data() }
          : null) ||
        (phoneSnap && !phoneSnap.empty
          ? { id: phoneSnap.docs[0].id, data: phoneSnap.docs[0].data() }
          : null);

      if (matchedPaidDoc) {
        const existingData = matchedPaidDoc.data;
        return NextResponse.json({
          already_paid: true,
          already_submitted: existingData.status === 'SUBMITTED',
          order_id: existingData.cashfree_order_id || '',
          docId: matchedPaidDoc.id,
          registrationId: existingData.registrationId || matchedPaidDoc.id,
          amount: existingData.amount || SUMMIT_JOINING_FEE_INR,
        });
      }
    } catch {
      // non-blocking
    }

    const baseUrl = getCashfreeBaseUrl(appId);
    const siteUrl = getSiteUrl(req);
    const cfMode = baseUrl.includes('sandbox') ? 'sandbox' : 'production';

    // Always enforce authoritative server-side fee (₹599 for 2 entries)
    const orderAmount = SUMMIT_JOINING_FEE_INR;
    const orderId = `gls26_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

    const sanitizeTag = (val: string, maxLen = 50) =>
      val
        .replace(/&/g, 'and')
        .replace(/[–—]/g, '-')
        .replace(/[^a-zA-Z0-9 .@_-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .substring(0, maxLen);

    const cfPayload = JSON.stringify({
      order_id: orderId,
      order_amount: orderAmount,
      order_currency: 'INR',
      customer_details: {
        customer_id: `gls26_${cfPhone}`,
        customer_name: cleanName.substring(0, 50),
        customer_email: cleanEmail || 'writer@inkfetish.in',
        customer_phone: cfPhone,
      },
      order_tags: {
        source: 'global_literature_summit_2026',
        registrationId: sanitizeTag(finalRegId, 50),
        docId: sanitizeTag(finalDocId, 50),
        name: sanitizeTag(cleanName, 50),
        email: sanitizeTag(cleanEmail, 50),
        phone: sanitizeTag(cfPhone, 20),
        category: sanitizeTag(cleanCategory, 50),
        ageDivision: sanitizeTag(cleanAgeDivision, 50),
      },
      order_meta: {
        return_url: `${siteUrl}/global-literature-summit/register?order_id={order_id}&reg_id=${encodeURIComponent(
          finalRegId
        )}`,
        notify_url: `${siteUrl}/api/cashfree/webhook`,
      },
      order_note: `Global Literature Summit 2026 Joining Fee 2 Entries - ${cleanName}`.substring(0, 200),
    });

    const cfHeaders = {
      'x-client-id': appId,
      'x-client-secret': secretKey,
      'x-api-version': '2025-01-01',
      'Content-Type': 'application/json',
    };

    // Call Cashfree PG with 1 automatic retry on transient connect timeout
    let response: Response;
    try {
      response = await fetch(`${baseUrl}/pg/orders`, {
        method: 'POST',
        headers: cfHeaders,
        body: cfPayload,
      });
    } catch {
      response = await fetch(`${baseUrl}/pg/orders`, {
        method: 'POST',
        headers: cfHeaders,
        body: cfPayload,
      });
    }

    const data = await response.json();

    if (!response.ok) {
      console.error('Cashfree GLS 2026 create-order API error:', data);
      return NextResponse.json(
        { error: data.message || 'Failed to create payment order' },
        { status: response.status }
      );
    }

    // Non-blocking pre-save of PENDING registration to Firestore
    const regRecord = {
      registrationId: finalRegId,
      docId: finalDocId,
      fullName: String(name).trim(),
      email: cleanEmail,
      whatsapp: fullPhoneDisplay,
      rawPhone: rawDigits,
      countryCode: String(countryCode || 'IN').toUpperCase(),
      countryDial: cleanDial,
      category: cleanCategory,
      ageDivision: cleanAgeDivision,
      entriesAllowed: 2,
      amount: orderAmount,
      contestName: 'The Annual Global Literature Summit 2026',
      cashfree_order_id: orderId,
      payment_status: 'PENDING',
      status: 'REGISTERED_PENDING_PAYMENT',
      updated_at: new Date().toISOString(),
    };

    // Save PENDING registration via Firebase Web SDK + non-blocking Admin SDK mirror
    void setDoc(
      doc(db, GLOBAL_SUMMIT_COLLECTION, finalDocId),
      { ...regRecord, createdAt: serverTimestamp() },
      { merge: true }
    ).catch(() => {});

    void (async () => {
      try {
        const adminDb = getAdminDb();
        if (adminDb) {
          await adminDb
            .collection(GLOBAL_SUMMIT_COLLECTION)
            .doc(finalDocId)
            .set(regRecord, { merge: true });
        }
      } catch {
        // ignore
      }
    })();

    return NextResponse.json({
      payment_session_id: data.payment_session_id,
      order_id: data.order_id,
      docId: finalDocId,
      registrationId: finalRegId,
      amount: orderAmount,
      mode: cfMode,
    });
  } catch (error: unknown) {
    console.error('Error creating Global Literature Summit Cashfree order:', error);
    const message =
      error instanceof Error ? error.message : 'Failed to create payment order';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
