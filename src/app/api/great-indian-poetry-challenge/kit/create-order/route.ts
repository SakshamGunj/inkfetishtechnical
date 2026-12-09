import { NextResponse } from 'next/server';
import admin, { getAdminDb } from '@/lib/firebase-admin';
import {
  GIPC_KIT_LEADS_COLLECTION,
  GIPC_KIT_NAMES,
  GIPC_KIT_ORDERS_COLLECTION,
  GIPC_KIT_PRICES,
  normalizeGipcKitPackage,
} from '@/lib/gipcKitPayment';

export const runtime = 'nodejs';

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

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const packageId = normalizeGipcKitPackage(body.packageId);
    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phoneRaw = String(body.whatsapp || '').replace(/\D/g, '');
    const address = String(body.address || '').trim();
    const city = String(body.city || '').trim();
    const state = String(body.state || '').trim();
    const cityState = [city, state].filter(Boolean).join(', ') || String(body.cityState || '').trim();
    const pincode = String(body.pincode || '').replace(/\D/g, '').slice(0, 6);

    if (!fullName || fullName.length < 2) {
      return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (phoneRaw.length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit WhatsApp number.' },
        { status: 400 }
      );
    }
    if (!address || address.length < 5 || !city || !state || pincode.length < 6) {
      return NextResponse.json(
        { error: 'Please enter your complete delivery address (House/Area), City, State, and 6-digit Pincode.' },
        { status: 400 }
      );
    }

    const appId = process.env.CASHFREE_APP_ID;
    const secretKey = process.env.CASHFREE_SECRET_KEY;

    if (!appId || !secretKey) {
      return NextResponse.json({ error: 'Payment gateway configuration error.' }, { status: 500 });
    }

    const phone10 = phoneRaw.slice(-10);
    const leadId = `gipckit_lead_${phone10}`;
    const db = getAdminDb();

    // Prevent duplicate purchase if this WhatsApp number already has a PAID kit order
    if (db) {
      try {
        const existingLead = await db.collection(GIPC_KIT_LEADS_COLLECTION).doc(leadId).get();
        if (existingLead.exists) {
          const leadData = existingLead.data() || {};
          if (leadData.stage === 'PAID' && leadData.order_id) {
            const paidPkgId = normalizeGipcKitPackage(leadData.package_id);
            return NextResponse.json({
              already_paid: true,
              order_id: leadData.order_id,
              package_id: paidPkgId,
              package_name: leadData.package_name || GIPC_KIT_NAMES[paidPkgId],
              amount: Number(leadData.amount || GIPC_KIT_PRICES[paidPkgId]),
              full_name: leadData.full_name || fullName,
              email: leadData.email || email,
              whatsapp: leadData.whatsapp || phone10,
              address: leadData.address || address,
              city: leadData.city || city,
              state: leadData.state || state,
              city_state: leadData.city_state || cityState,
              pincode: leadData.pincode || pincode,
              paid_at: leadData.paid_at || leadData.updated_at || new Date().toISOString(),
            });
          }
        }
      } catch (checkErr) {
        console.error('Duplicate kit order check error (continuing):', checkErr);
      }
    }

    // Authoritative server-side pricing — never trust client amount
    const amount = GIPC_KIT_PRICES[packageId];
    const packageName = GIPC_KIT_NAMES[packageId];
    const baseUrl = getCashfreeBaseUrl(appId);
    const cashfreeMode = baseUrl.includes('sandbox') ? 'sandbox' : 'production';
    const siteUrl = getSiteUrl(request);

    let cleanCfName = fullName.replace(/[^a-zA-Z0-9 ]/g, '').trim();
    if (cleanCfName.length < 3) cleanCfName = `${cleanCfName} Poet`.trim();
    cleanCfName = cleanCfName.slice(0, 50);

    const randomPart = Math.random().toString(36).slice(2, 7);
    const orderId = `gipckit_${packageId === 'with-book' ? 'bk' : 'nb'}_${Date.now()}_${randomPart}`;

    const safeTagAddress = address.replace(/\s+/g, ' ').trim().slice(0, 100);
    const safeTagCity = city.replace(/\s+/g, ' ').trim().slice(0, 50);
    const safeTagState = state.replace(/\s+/g, ' ').trim().slice(0, 50);
    const safeOrderNote = `Great Indian Official Kit (${packageName}) - ${cleanCfName}`.slice(0, 180);

    const response = await fetch(`${baseUrl}/pg/orders`, {
      method: 'POST',
      headers: {
        'x-client-id': appId,
        'x-client-secret': secretKey,
        'x-api-version': '2025-01-01',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        order_id: orderId,
        order_amount: amount,
        order_currency: 'INR',
        customer_details: {
          customer_id: `gipckit_${phone10}`,
          customer_name: cleanCfName,
          customer_email: email,
          customer_phone: phone10,
        },
        order_tags: {
          source: 'great_indian_free_poetry_challenge_kit',
          lead_id: leadId,
          package_id: packageId,
          name: fullName.replace(/\s+/g, ' ').trim().slice(0, 50),
          email: email.slice(0, 50),
          whatsapp: phone10,
          address: safeTagAddress,
          city: safeTagCity,
          state: safeTagState,
          pincode,
        },
        order_meta: {
          return_url: `${siteUrl}/great-indian-poetry-challenge/kit?order_id={order_id}&paid=1`,
          notify_url: `${siteUrl}/api/cashfree/webhook`,
        },
        order_note: safeOrderNote,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Cashfree GIPC Kit create-order error:', data);
      return NextResponse.json(
        { error: data.message || 'Failed to initiate Cashfree payment order.' },
        { status: response.status }
      );
    }

    // Save PENDING order & lead to Firestore (bounded timeout so checkout never stalls)
    if (db) {
      const now = new Date().toISOString();
      const dbWritePromise = Promise.all([
        db.collection(GIPC_KIT_ORDERS_COLLECTION).doc(orderId).set({
          order_id: orderId,
          lead_id: leadId,
          source: 'great_indian_free_poetry_challenge_kit',
          package_id: packageId,
          package_name: packageName,
          amount,
          full_name: fullName,
          email,
          whatsapp: phone10,
          address,
          city,
          state,
          city_state: cityState,
          pincode,
          status: 'PENDING',
          created_at: now,
          updated_at: now,
        }),
        db
          .collection(GIPC_KIT_LEADS_COLLECTION)
          .doc(leadId)
          .set(
            {
              lead_id: leadId,
              source: 'great_indian_free_poetry_challenge_kit',
              full_name: fullName,
              email,
              whatsapp: phone10,
              address,
              city,
              state,
              city_state: cityState,
              pincode,
              package_id: packageId,
              package_name: packageName,
              amount,
              order_id: orderId,
              order_ids: admin.firestore.FieldValue.arrayUnion(orderId),
              stage: 'PAYMENT_INITIATED',
              updated_at: now,
            },
            { merge: true }
          ),
      ]).catch((dbErr) => {
        console.error('Failed to save PENDING GIPC Kit order:', dbErr);
      });

      await Promise.race([
        dbWritePromise,
        new Promise((resolve) => setTimeout(resolve, 2500)),
      ]);
    }

    return NextResponse.json({
      payment_session_id: data.payment_session_id,
      order_id: data.order_id,
      cashfree_mode: cashfreeMode,
      amount,
      package_id: packageId,
      package_name: packageName,
    });
  } catch (error: any) {
    console.error('GIPC Kit create-order error:', error);
    const isNetworkError =
      error?.name === 'TypeError' && String(error?.message || '').includes('fetch failed');
    return NextResponse.json(
      {
        error: isNetworkError
          ? 'Could not connect to Cashfree right now. Please check your internet connection and try again.'
          : 'Internal server error',
      },
      { status: isNetworkError ? 503 : 500 }
    );
  }
}
