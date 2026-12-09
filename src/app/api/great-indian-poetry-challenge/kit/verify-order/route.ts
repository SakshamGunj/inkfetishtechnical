import { NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import {
  GIPC_KIT_LEADS_COLLECTION,
  GIPC_KIT_NAMES,
  GIPC_KIT_ORDERS_COLLECTION,
  GIPC_KIT_PRICES,
  markGipcKitFailed,
  markGipcKitPaid,
  normalizeGipcKitPackage,
} from '@/lib/gipcKitPayment';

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

async function fetchCashfreeOrder(
  baseUrl: string,
  appId: string,
  secretKey: string,
  orderId: string
): Promise<{
  isPaid: boolean;
  orderStatus: string;
  orderData?: any;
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
    if (!response.ok) return { isPaid: false, orderStatus: 'ERROR' };
    const data = await response.json();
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

async function fetchLatestFailureReason(
  baseUrl: string,
  appId: string,
  secretKey: string,
  orderId: string
): Promise<{ paymentStatus?: string; reason?: string }> {
  try {
    const response = await fetch(
      `${baseUrl}/pg/orders/${encodeURIComponent(orderId)}/payments`,
      {
        method: 'GET',
        headers: {
          'x-client-id': appId,
          'x-client-secret': secretKey,
          'x-api-version': '2025-01-01',
        },
        cache: 'no-store',
      }
    );
    if (!response.ok) return {};
    const payments = await response.json();
    if (!Array.isArray(payments) || payments.length === 0) return {};

    const latest = payments[0];
    const pStatus = String(latest?.payment_status || '');
    const msg =
      String(latest?.payment_message || '').trim() ||
      String(latest?.error_details?.error_description || '').trim();

    if (pStatus === 'FAILED' || pStatus === 'USER_DROPPED' || pStatus === 'CANCELLED') {
      return {
        paymentStatus: pStatus,
        reason:
          msg ||
          (pStatus === 'USER_DROPPED'
            ? 'Payment window was closed before completing the transaction.'
            : 'Bank or UPI declined the transaction.'),
      };
    }
    return { paymentStatus: pStatus, reason: msg || undefined };
  } catch {
    return {};
  }
}

async function handleVerify(params: {
  orderId?: string;
  orderIds?: string[];
  phone?: string;
  email?: string;
}) {
  const appId = process.env.CASHFREE_APP_ID;
  const secretKey = process.env.CASHFREE_SECRET_KEY;

  if (!appId || !secretKey) {
    return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
  }

  const baseUrl = getCashfreeBaseUrl(appId);
  const candidateOrderIds = new Set<string>();
  if (params.orderId) candidateOrderIds.add(String(params.orderId).trim());
  if (Array.isArray(params.orderIds)) {
    params.orderIds.forEach((id) => {
      if (id && typeof id === 'string') candidateOrderIds.add(id.trim());
    });
  }

  const phone10 = String(params.phone || '').replace(/\D/g, '').slice(-10);
  const db = getAdminDb();

  // 1. Fast Firestore check (in case webhook already marked PAID or stored prior order_ids)
  if (db && phone10.length === 10) {
    const leadSnap = await withTimeout(
      db.collection(GIPC_KIT_LEADS_COLLECTION).doc(`gipckit_lead_${phone10}`).get().catch(() => null),
      1800,
      null
    );
    if (leadSnap?.exists) {
      const leadData = leadSnap.data() || {};
      if (leadData.stage === 'PAID' && leadData.order_id) {
        const pkgId = normalizeGipcKitPackage(leadData.package_id);
        return NextResponse.json({
          order_id: leadData.order_id,
          order_status: 'PAID',
          status: 'PAID',
          package_id: pkgId,
          package_name: leadData.package_name || GIPC_KIT_NAMES[pkgId],
          order_amount: Number(leadData.amount || GIPC_KIT_PRICES[pkgId]),
          full_name: leadData.full_name || '',
          email: leadData.email || '',
          whatsapp: leadData.whatsapp || phone10,
          address: leadData.address || '',
          city: leadData.city || '',
          state: leadData.state || '',
          city_state:
            leadData.city_state ||
            [leadData.city, leadData.state].filter(Boolean).join(', '),
          pincode: leadData.pincode || '',
          paid_at: leadData.paid_at || leadData.updated_at || '',
        });
      }
      if (typeof leadData.order_id === 'string' && leadData.order_id) {
        candidateOrderIds.add(leadData.order_id);
      }
      if (Array.isArray(leadData.order_ids)) {
        leadData.order_ids.forEach((id: unknown) => {
          if (typeof id === 'string' && id) candidateOrderIds.add(id);
        });
      }
    }
  }

  // Also check Firestore order doc directly if orderId was supplied and already marked PAID by webhook
  if (db && params.orderId) {
    const orderSnap = await withTimeout(
      db.collection(GIPC_KIT_ORDERS_COLLECTION).doc(String(params.orderId).trim()).get().catch(() => null),
      1500,
      null
    );
    if (orderSnap?.exists) {
      const d = orderSnap.data() || {};
      if (d.status === 'PAID') {
        const pkgId = normalizeGipcKitPackage(d.package_id);
        return NextResponse.json({
          order_id: d.order_id || params.orderId,
          order_status: 'PAID',
          status: 'PAID',
          package_id: pkgId,
          package_name: d.package_name || GIPC_KIT_NAMES[pkgId],
          order_amount: Number(d.amount || GIPC_KIT_PRICES[pkgId]),
          full_name: d.full_name || '',
          email: d.email || '',
          whatsapp: d.whatsapp || '',
          address: d.address || '',
          city: d.city || '',
          state: d.state || '',
          city_state: d.city_state || [d.city, d.state].filter(Boolean).join(', '),
          pincode: d.pincode || '',
          paid_at: d.paid_at || d.updated_at || '',
        });
      }
    }
  }

  const orderList = Array.from(candidateOrderIds).filter(Boolean);
  if (orderList.length === 0) {
    return NextResponse.json(
      { order_status: 'NOT_FOUND', status: 'NOT_FOUND', failure_reason: 'No kit order found yet.' },
      { status: 200 }
    );
  }

  // 2. Verify all candidate order IDs directly with Cashfree PG API (Authoritative Source)
  const checks = await Promise.all(
    orderList.map(async (id) => ({
      id,
      ...(await fetchCashfreeOrder(baseUrl, appId, secretKey, id)),
    }))
  );

  const paidMatch = checks.find((c) => c.isPaid);
  if (paidMatch && paidMatch.orderData) {
    const data = paidMatch.orderData;
    const tags = data.order_tags || {};
    const pkgId = normalizeGipcKitPackage(tags.package_id);

    const { orderRecord } = await markGipcKitPaid({
      orderId: paidMatch.id,
      cfOrderId: String(data.cf_order_id || ''),
      amount: Number(data.order_amount || GIPC_KIT_PRICES[pkgId]),
      tags,
      email: tags.email || params.email || '',
      phone: tags.whatsapp || phone10,
      source: 'verify',
    });

    const finalPkgId = normalizeGipcKitPackage(orderRecord?.package_id || pkgId);
    const finalCity = String(orderRecord?.city || tags.city || '');
    const finalState = String(orderRecord?.state || tags.state || '');
    return NextResponse.json({
      order_id: paidMatch.id,
      order_status: 'PAID',
      status: 'PAID',
      package_id: finalPkgId,
      package_name: String(orderRecord?.package_name || GIPC_KIT_NAMES[finalPkgId]),
      order_amount: Number(orderRecord?.amount || data.order_amount || GIPC_KIT_PRICES[finalPkgId]),
      full_name: String(orderRecord?.full_name || tags.name || ''),
      email: String(orderRecord?.email || tags.email || params.email || ''),
      whatsapp: String(orderRecord?.whatsapp || tags.whatsapp || phone10 || ''),
      address: String(orderRecord?.address || tags.address || ''),
      city: finalCity,
      state: finalState,
      city_state:
        String(orderRecord?.city_state || '') ||
        [finalCity, finalState].filter(Boolean).join(', ') ||
        String(tags.city_state || ''),
      pincode: String(orderRecord?.pincode || tags.pincode || ''),
      paid_at: String(orderRecord?.paid_at || new Date().toISOString()),
    });
  }

  // 3. Not PAID yet — inspect latest order's payment attempts for exact failure reason
  const latestCheck = checks[0];
  const failureInfo = await fetchLatestFailureReason(
    baseUrl,
    appId,
    secretKey,
    latestCheck.id
  );

  if (
    failureInfo.paymentStatus === 'FAILED' ||
    failureInfo.paymentStatus === 'USER_DROPPED' ||
    failureInfo.paymentStatus === 'CANCELLED'
  ) {
    void markGipcKitFailed({
      orderId: latestCheck.id,
      paymentStatus: failureInfo.paymentStatus,
      reason: failureInfo.reason,
      tags: latestCheck.orderData?.order_tags || {},
    });
  }

  return NextResponse.json({
    order_id: latestCheck.id,
    order_status: failureInfo.paymentStatus || latestCheck.orderStatus || 'ACTIVE',
    status: failureInfo.paymentStatus || latestCheck.orderStatus || 'ACTIVE',
    failure_reason:
      failureInfo.reason ||
      'Payment was not completed yet. If money was deducted, click "Already Paid? Verify Payment" in a few seconds.',
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return await handleVerify({
      orderId: body.order_id,
      orderIds: body.order_ids,
      phone: body.phone,
      email: body.email,
    });
  } catch (error) {
    console.error('GIPC Kit POST verify-order error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get('order_id') || undefined;
    const phone = searchParams.get('phone') || undefined;
    if (!orderId && !phone) {
      return NextResponse.json({ error: 'Missing order_id' }, { status: 400 });
    }
    return await handleVerify({ orderId, phone });
  } catch (error) {
    console.error('GIPC Kit GET verify-order error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
