import { NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import {
  LAMO_LEADS_COLLECTION,
  markLoveAtMinusOneFailed,
  markLoveAtMinusOnePaid,
} from '@/lib/loveAtMinusOnePayment';
import { LAMO_PRICES } from '@/lib/loveAtMinusOneConfig';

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

    // Look for latest failed / dropped attempt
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
      db.collection(LAMO_LEADS_COLLECTION).doc(`lamo_lead_${phone10}`).get().catch(() => null),
      1500,
      null
    );
    if (leadSnap?.exists) {
      const leadData = leadSnap.data() || {};
      if (leadData.stage === 'PAID' || leadData.stage === 'SUBMITTED') {
        return NextResponse.json({
          order_id: leadData.order_id || '',
          order_status: 'PAID',
          status: 'PAID',
          package_type: leadData.package_type === 'premium' ? 'premium' : 'standard',
          order_amount:
            leadData.amount ||
            (leadData.package_type === 'premium' ? LAMO_PRICES.premium : LAMO_PRICES.standard),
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

  const orderList = Array.from(candidateOrderIds).filter(Boolean);
  if (orderList.length === 0) {
    return NextResponse.json(
      { order_status: 'NOT_FOUND', status: 'NOT_FOUND', failure_reason: 'No payment order found yet.' },
      { status: 200 }
    );
  }

  // 2. Check all candidate order IDs in parallel directly with Cashfree PG API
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
    const packageType = tags.package_type === 'premium' ? 'premium' : 'standard';

    await markLoveAtMinusOnePaid({
      orderId: paidMatch.id,
      cfOrderId: String(data.cf_order_id || ''),
      amount: Number(data.order_amount || 0),
      tags,
      email: tags.email || params.email || '',
      phone: tags.whatsapp || phone10,
      source: 'verify',
    });

    return NextResponse.json({
      order_id: paidMatch.id,
      order_status: 'PAID',
      status: 'PAID',
      order_amount: data.order_amount,
      package_type: packageType,
      order_tags: tags,
    });
  }

  // 3. Not PAID yet — inspect the latest order's payment attempts for exact failure reason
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
    void markLoveAtMinusOneFailed({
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
    console.error('Love at Minus One POST verify-order error:', error);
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
    console.error('Love at Minus One GET verify-order error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
