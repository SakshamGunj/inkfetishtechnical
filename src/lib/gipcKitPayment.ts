import admin, { getAdminDb } from '@/lib/firebase-admin';

export type GipcKitPackageId = 'without-book' | 'with-book';

export const GIPC_KIT_PRICES: Record<GipcKitPackageId, number> = {
  'without-book': 399,
  'with-book': 599,
};

export const GIPC_KIT_NAMES: Record<GipcKitPackageId, string> = {
  'without-book': 'Essential Poet Kit (Without Book)',
  'with-book': 'Premium Poet Kit (With Book)',
};

export const GIPC_KIT_ORDERS_COLLECTION = 'great_indian_poetry_kit_orders';
export const GIPC_KIT_LEADS_COLLECTION = 'great_indian_poetry_kit_leads';

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function normalizeGipcKitPackage(value: unknown): GipcKitPackageId {
  return value === 'without-book' ? 'without-book' : 'with-book';
}

export async function markGipcKitPaid(params: {
  orderId: string;
  cfOrderId?: string;
  amount?: number;
  tags?: Record<string, string>;
  email?: string;
  phone?: string;
  source?: 'verify' | 'webhook';
}): Promise<{ marked: boolean; leadId?: string; orderRecord?: Record<string, unknown> }> {
  const db = getAdminDb();
  if (!db) return { marked: false };

  const tags = params.tags || {};
  const packageId = normalizeGipcKitPackage(tags.package_id);
  const phone10 = (asString(tags.whatsapp) || asString(params.phone))
    .replace(/\D/g, '')
    .slice(-10);
  const email = (asString(tags.email) || asString(params.email)).toLowerCase();
  const leadId =
    asString(tags.lead_id) ||
    (phone10.length === 10 ? `gipckit_lead_${phone10}` : '');
  const now = new Date().toISOString();

  // Merge with any existing PENDING order doc so full address/name is never truncated by tag limits
  let existingData: Record<string, unknown> = {};
  try {
    const existingSnap = await db.collection(GIPC_KIT_ORDERS_COLLECTION).doc(params.orderId).get();
    if (existingSnap.exists) {
      existingData = existingSnap.data() || {};
    }
  } catch {
    // ignore read failure and fall back to tags
  }

  const resolvedPackageId = normalizeGipcKitPackage(existingData.package_id || packageId);
  const resolvedAmount =
    typeof params.amount === 'number' && params.amount > 0
      ? params.amount
      : typeof existingData.amount === 'number' && existingData.amount > 0
      ? existingData.amount
      : GIPC_KIT_PRICES[resolvedPackageId];

  const resolvedCity = asString(existingData.city) || asString(tags.city);
  const resolvedState = asString(existingData.state) || asString(tags.state);
  const resolvedCityState =
    asString(existingData.city_state) ||
    [resolvedCity, resolvedState].filter(Boolean).join(', ') ||
    asString(tags.city_state);

  const orderUpdate: Record<string, unknown> = {
    order_id: params.orderId,
    cf_order_id: asString(params.cfOrderId) || asString(existingData.cf_order_id),
    lead_id: leadId || asString(existingData.lead_id),
    source: 'great_indian_free_poetry_challenge_kit',
    package_id: resolvedPackageId,
    package_name: GIPC_KIT_NAMES[resolvedPackageId],
    amount: resolvedAmount,
    full_name: asString(existingData.full_name) || asString(tags.name),
    email: asString(existingData.email) || email,
    whatsapp: asString(existingData.whatsapp) || phone10,
    address: asString(existingData.address) || asString(tags.address),
    city: resolvedCity,
    state: resolvedState,
    city_state: resolvedCityState,
    pincode: asString(existingData.pincode) || asString(tags.pincode),
    status: 'PAID',
    verified_via: params.source || 'verify',
    paid_at: asString(existingData.paid_at) || now,
    updated_at: now,
  };

  const writes: Promise<unknown>[] = [
    db
      .collection(GIPC_KIT_ORDERS_COLLECTION)
      .doc(params.orderId)
      .set(orderUpdate, { merge: true }),
  ];

  const finalLeadId = asString(orderUpdate.lead_id);
  if (finalLeadId) {
    writes.push(
      db
        .collection(GIPC_KIT_LEADS_COLLECTION)
        .doc(finalLeadId)
        .set(
          {
            lead_id: finalLeadId,
            source: 'great_indian_free_poetry_challenge_kit',
            full_name: orderUpdate.full_name || undefined,
            email: orderUpdate.email || undefined,
            whatsapp: orderUpdate.whatsapp || undefined,
            address: orderUpdate.address || undefined,
            city: orderUpdate.city || undefined,
            state: orderUpdate.state || undefined,
            city_state: orderUpdate.city_state || undefined,
            pincode: orderUpdate.pincode || undefined,
            package_id: resolvedPackageId,
            package_name: GIPC_KIT_NAMES[resolvedPackageId],
            amount: resolvedAmount,
            order_id: params.orderId,
            order_ids: admin.firestore.FieldValue.arrayUnion(params.orderId),
            stage: 'PAID',
            paid_at: orderUpdate.paid_at,
            updated_at: now,
          },
          { merge: true }
        )
    );
  }

  try {
    await Promise.all(writes);
    return { marked: true, leadId: finalLeadId, orderRecord: orderUpdate };
  } catch (err) {
    console.error('markGipcKitPaid Firestore error:', err);
    return { marked: false, leadId: finalLeadId, orderRecord: orderUpdate };
  }
}

export async function markGipcKitFailed(params: {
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
    (phone10.length === 10 ? `gipckit_lead_${phone10}` : '');
  const now = new Date().toISOString();

  try {
    // Idempotency guard: never downgrade an already PAID order
    const orderRef = db.collection(GIPC_KIT_ORDERS_COLLECTION).doc(params.orderId);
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
      const leadRef = db.collection(GIPC_KIT_LEADS_COLLECTION).doc(leadId);
      const leadSnap = await leadRef.get();
      const currentStage = leadSnap.exists ? leadSnap.data()?.stage : '';
      if (currentStage !== 'PAID') {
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
    console.error('markGipcKitFailed Firestore error:', err);
  }
}
