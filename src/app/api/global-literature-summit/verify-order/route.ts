import { NextResponse } from 'next/server';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
  type DocumentData,
  type QuerySnapshot,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import {
  GLOBAL_SUMMIT_COLLECTION,
  markGlobalSummitPaid,
} from '@/lib/globalSummitPayment';

export const runtime = 'nodejs';

function getCashfreeBaseUrl(appId: string): string {
  if (process.env.CASHFREE_ENV === 'production') return 'https://api.cashfree.com';
  if (appId.startsWith('TEST')) return 'https://sandbox.cashfree.com';
  return 'https://api.cashfree.com';
}

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

async function checkSingleOrderWithCashfree(
  baseUrl: string,
  appId: string,
  secretKey: string,
  orderId: string
): Promise<{
  isPaid: boolean;
  orderStatus: string;
  orderData?: Record<string, unknown>;
}> {
  try {
    const response = await fetch(`${baseUrl}/pg/orders/${encodeURIComponent(orderId)}`, {
      method: 'GET',
      headers: {
        'x-client-id': appId,
        'x-client-secret': secretKey,
        'x-api-version': '2025-01-01',
      },
      cache: 'no-store',
    });
    if (!response.ok) {
      return { isPaid: false, orderStatus: 'ERROR' };
    }
    const data = (await response.json()) as Record<string, unknown>;
    const orderStatus = String(data?.order_status || 'ACTIVE');
    return {
      isPaid: orderStatus === 'PAID',
      orderStatus,
      orderData: data,
    };
  } catch {
    return { isPaid: false, orderStatus: 'ERROR' };
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      order_id,
      order_ids,
      docId,
      registrationId,
      email,
      phone,
    }: {
      order_id?: string;
      order_ids?: string[];
      docId?: string;
      registrationId?: string;
      email?: string;
      phone?: string;
    } = body;

    const appId = process.env.CASHFREE_APP_ID;
    const secretKey = process.env.CASHFREE_SECRET_KEY;

    if (!appId || !secretKey) {
      return NextResponse.json(
        { error: 'Payment gateway configuration error' },
        { status: 500 }
      );
    }

    const baseUrl = getCashfreeBaseUrl(appId);

    // 0. Fast Firestore check via Web SDK
    const lookupDocId = String(docId || registrationId || '').trim();
    if (lookupDocId) {
      const snap = await withTimeout(
        getDoc(doc(db, GLOBAL_SUMMIT_COLLECTION, lookupDocId)).catch(() => null),
        1500,
        null
      );

      const existingDoc = snap?.exists() ? snap.data() : null;

      if (existingDoc && existingDoc.status === 'SUBMITTED') {
        return NextResponse.json({
          status: 'ALREADY_SUBMITTED',
          order_status: 'ALREADY_SUBMITTED',
          order_id: existingDoc.cashfree_order_id || '',
          docId: lookupDocId,
          registration: {
            docId: lookupDocId,
            registrationId: existingDoc.registrationId || lookupDocId,
            fullName: existingDoc.fullName || '',
            email: existingDoc.email || '',
            whatsapp: existingDoc.whatsapp || '',
            countryDial: existingDoc.countryDial || '+91',
            category: existingDoc.category || '',
            ageDivision: existingDoc.ageDivision || '',
            amount: existingDoc.amount || 599,
            status: 'SUBMITTED',
          },
        });
      }

      const paidDoc = existingDoc?.payment_status === 'PAID' ? existingDoc : null;

      if (paidDoc) {
        return NextResponse.json({
          status: 'PAID',
          order_status: 'PAID',
          order_id: paidDoc.cashfree_order_id || '',
          docId: lookupDocId,
          registration: {
            docId: lookupDocId,
            registrationId: paidDoc.registrationId || lookupDocId,
            fullName: paidDoc.fullName || '',
            email: paidDoc.email || '',
            whatsapp: paidDoc.whatsapp || '',
            countryDial: paidDoc.countryDial || '+91',
            category: paidDoc.category || '',
            ageDivision: paidDoc.ageDivision || '',
            amount: paidDoc.amount || 599,
            status: paidDoc.status || 'REGISTERED_PAID',
          },
        });
      }
    }

    // 1. Gather all candidate order IDs (handles retries & background UPI approvals)
    const candidateOrderIds = new Set<string>();
    if (order_id) candidateOrderIds.add(String(order_id).trim());
    if (Array.isArray(order_ids)) {
      order_ids.forEach((id) => {
        if (id && typeof id === 'string') candidateOrderIds.add(id.trim());
      });
    }

    const orderList = Array.from(candidateOrderIds).filter(Boolean);

    // 2. FAST PATH: Verify directly with Cashfree REST API (GET /pg/orders/{order_id})
    if (orderList.length > 0) {
      const checks = await Promise.all(
        orderList.map(async (id) => ({
          id,
          ...(await checkSingleOrderWithCashfree(baseUrl, appId, secretKey, id)),
        }))
      );

      const paidCheck = checks.find((c) => c.isPaid);
      if (paidCheck) {
        const orderData = paidCheck.orderData || {};
        const tags = (orderData.order_tags as Record<string, string>) || {};
        const customerDetails =
          (orderData.customer_details as Record<string, string>) || {};
        const targetDocId = tags.docId || docId || registrationId || paidCheck.id;
        const finalRegId = tags.registrationId || registrationId || targetDocId;
        const paidAmount = Number(orderData.order_amount || 599);

        // Fire-and-forget Firestore update so response returns immediately
        void withTimeout(
          markGlobalSummitPaid({
            orderId: paidCheck.id,
            cfOrderId: String(orderData.cf_order_id || ''),
            amount: paidAmount,
            tags: {
              ...tags,
              docId: targetDocId,
              registrationId: finalRegId,
            },
            email: tags.email || customerDetails.customer_email || email || '',
            phone: tags.phone || customerDetails.customer_phone || phone || '',
          }),
          1200,
          { marked: false }
        ).catch(() => {});

        return NextResponse.json({
          status: 'PAID',
          order_status: 'PAID',
          order_id: paidCheck.id,
          docId: targetDocId,
          registration: {
            docId: targetDocId,
            registrationId: finalRegId,
            fullName: tags.name || customerDetails.customer_name || '',
            email: tags.email || customerDetails.customer_email || email || '',
            whatsapp: tags.phone || customerDetails.customer_phone || phone || '',
            countryDial: tags.countryDial || '+91',
            category: tags.category || '',
            ageDivision: tags.ageDivision || '',
            amount: paidAmount,
            status: 'REGISTERED_PAID',
          },
        });
      }

      // Order exists on Cashfree but is NOT paid (ACTIVE / EXPIRED / TERMINATED)
      const firstValidCheck = checks.find((c) => c.orderData) || checks[0];
      const firstData = firstValidCheck?.orderData || {};
      const firstTags = (firstData.order_tags as Record<string, string>) || {};
      const firstCustomer =
        (firstData.customer_details as Record<string, string>) || {};
      const latestStatus = firstValidCheck?.orderStatus || 'ACTIVE';

      return NextResponse.json({
        status: latestStatus,
        order_status: latestStatus,
        order_id: firstValidCheck?.id || '',
        docId: firstTags.docId || docId || registrationId || '',
        registration: firstTags.name
          ? {
              docId: firstTags.docId || docId || registrationId || '',
              registrationId: firstTags.registrationId || registrationId || '',
              fullName: firstTags.name || firstCustomer.customer_name || '',
              email: firstTags.email || firstCustomer.customer_email || email || '',
              whatsapp: firstTags.phone || firstCustomer.customer_phone || phone || '',
              countryDial: firstTags.countryDial || '+91',
              category: firstTags.category || '',
              ageDivision: firstTags.ageDivision || '',
              amount: Number(firstData.order_amount || 599),
              status: 'REGISTERED_PENDING_PAYMENT',
            }
          : undefined,
      });
    }

    // 3. Fallback: lookup PAID or SUBMITTED registration in Firestore by email or phone
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPhoneDigits = String(phone || '').replace(/\D/g, '');
    if (cleanEmail || cleanPhoneDigits) {
      const colRef = collection(db, GLOBAL_SUMMIT_COLLECTION);
      const queries: Promise<QuerySnapshot<DocumentData> | null>[] = [];
      if (cleanEmail) {
        queries.push(
          getDocs(
            query(
              colRef,
              where('email', '==', cleanEmail),
              where('payment_status', '==', 'PAID'),
              limit(1)
            )
          ).catch(() => null)
        );
      }
      if (cleanPhoneDigits) {
        queries.push(
          getDocs(
            query(
              colRef,
              where('rawPhone', '==', cleanPhoneDigits),
              where('payment_status', '==', 'PAID'),
              limit(1)
            )
          ).catch(() => null)
        );
      }

      const snaps = await withTimeout(Promise.all(queries), 1800, []);
      const matchedSnap = snaps.find((s) => s && !s.empty);
      if (matchedSnap && !matchedSnap.empty) {
        const matchedDoc = matchedSnap.docs[0];
        const d = matchedDoc.data();
        const isAlreadySubmitted = d.status === 'SUBMITTED';
        return NextResponse.json({
          status: isAlreadySubmitted ? 'ALREADY_SUBMITTED' : 'PAID',
          order_status: isAlreadySubmitted ? 'ALREADY_SUBMITTED' : 'PAID',
          order_id: d.cashfree_order_id || '',
          docId: matchedDoc.id,
          registration: {
            docId: matchedDoc.id,
            registrationId: d.registrationId || matchedDoc.id,
            fullName: d.fullName || '',
            email: d.email || '',
            whatsapp: d.whatsapp || '',
            countryDial: d.countryDial || '+91',
            category: d.category || '',
            ageDivision: d.ageDivision || '',
            amount: d.amount || 599,
            status: d.status || 'REGISTERED_PAID',
          },
        });
      }
    }

    return NextResponse.json({
      status: 'PENDING',
      order_status: 'PENDING',
    });
  } catch (error) {
    console.error('Error verifying Global Literature Summit order:', error);
    return NextResponse.json(
      { error: 'Failed to verify payment order' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get('order_id') || '';
  const docId = searchParams.get('docId') || '';
  const registrationId = searchParams.get('registrationId') || '';
  const fakeReq = new Request(req.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ order_id: orderId, docId, registrationId }),
  });
  return POST(fakeReq);
}
