import admin, { getAdminDb } from '@/lib/firebase-admin';
import { LAMO_PRICES } from '@/lib/loveAtMinusOneConfig';

export const LAMO_ORDERS_COLLECTION = 'love_at_minus_one_orders';
export const LAMO_LEADS_COLLECTION = 'love_at_minus_one_leads';

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export async function markLoveAtMinusOnePaid(params: {
  orderId: string;
  cfOrderId?: string;
  amount?: number;
  tags?: Record<string, string>;
  email?: string;
  phone?: string;
  source?: 'verify' | 'webhook';
}): Promise<{ marked: boolean; leadId?: string }> {
  const db = getAdminDb();
  if (!db) return { marked: false };

  const tags = params.tags || {};
  const packageType = tags.package_type === 'premium' ? 'premium' : 'standard';
  const phone10 = (asString(tags.whatsapp) || asString(params.phone))
    .replace(/\D/g, '')
    .slice(-10);
  const email = (asString(tags.email) || asString(params.email)).toLowerCase();
  const leadId =
    asString(tags.lead_id) ||
    (phone10.length === 10 ? `lamo_lead_${phone10}` : '');
  const now = new Date().toISOString();

  const orderUpdate: Record<string, unknown> = {
    order_id: params.orderId,
    cf_order_id: asString(params.cfOrderId),
    lead_id: leadId,
    package_type: packageType,
    name: asString(tags.name),
    email,
    whatsapp: phone10,
    address: asString(tags.address),
    city: asString(tags.city),
    state: asString(tags.state),
    pincode: asString(tags.pincode),
    amount:
      typeof params.amount === 'number' && params.amount > 0
        ? params.amount
        : packageType === 'premium'
        ? LAMO_PRICES.premium
        : LAMO_PRICES.standard,
    status: 'PAID',
    verified_via: params.source || 'verify',
    paid_at: now,
    updated_at: now,
  };

  const writes: Promise<unknown>[] = [
    db
      .collection(LAMO_ORDERS_COLLECTION)
      .doc(params.orderId)
      .set(orderUpdate, { merge: true }),
  ];

  if (leadId) {
    writes.push(
      db
        .collection(LAMO_LEADS_COLLECTION)
        .doc(leadId)
        .set(
          {
            lead_id: leadId,
            source: 'love_at_minus_one_2027',
            name: asString(tags.name) || undefined,
            email: email || undefined,
            whatsapp: phone10 || undefined,
            package_type: packageType,
            amount: orderUpdate.amount,
            address: asString(tags.address) || undefined,
            city: asString(tags.city) || undefined,
            state: asString(tags.state) || undefined,
            pincode: asString(tags.pincode) || undefined,
            order_id: params.orderId,
            order_ids: admin.firestore.FieldValue.arrayUnion(params.orderId),
            stage: 'PAID',
            paid_at: now,
            updated_at: now,
          },
          { merge: true }
        )
    );
  }

  try {
    await Promise.all(writes);
    return { marked: true, leadId };
  } catch (err) {
    console.error('markLoveAtMinusOnePaid Firestore error:', err);
    return { marked: false, leadId };
  }
}

export async function markLoveAtMinusOneFailed(params: {
  orderId: string;
  paymentStatus: string;
  reason?: string;
  tags?: Record<string, string>;
}): Promise<void> {
  const db = getAdminDb();
  if (!db) return;

  const tags = params.tags || {};
  const phone10 = asString(tags.whatsapp).replace(/\D/g, '').slice(-10);
  const leadId =
    asString(tags.lead_id) ||
    (phone10.length === 10 ? `lamo_lead_${phone10}` : '');
  const now = new Date().toISOString();

  try {
    // Idempotency guard: never downgrade an already PAID order
    const orderRef = db.collection(LAMO_ORDERS_COLLECTION).doc(params.orderId);
    const snap = await orderRef.get();
    if (snap.exists && snap.data()?.status === 'PAID') return;

    await orderRef.set(
      {
        order_id: params.orderId,
        status: params.paymentStatus || 'FAILED',
        failure_reason: asString(params.reason) || 'Payment was not completed',
        updated_at: now,
      },
      { merge: true }
    );

    if (leadId) {
      const leadRef = db.collection(LAMO_LEADS_COLLECTION).doc(leadId);
      const leadSnap = await leadRef.get();
      const currentStage = leadSnap.exists ? leadSnap.data()?.stage : '';
      if (currentStage !== 'PAID' && currentStage !== 'SUBMITTED') {
        await leadRef.set(
          {
            lead_id: leadId,
            last_failed_order_id: params.orderId,
            last_failure_reason: asString(params.reason) || 'Payment was not completed',
            stage: 'PAYMENT_FAILED',
            updated_at: now,
          },
          { merge: true }
        );
      }
    }
  } catch (err) {
    console.error('markLoveAtMinusOneFailed Firestore error:', err);
  }
}
