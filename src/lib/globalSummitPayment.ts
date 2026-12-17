import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import admin, { getAdminDb } from '@/lib/firebase-admin';

export const GLOBAL_SUMMIT_COLLECTION = 'global_literature_summit_2026';

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export async function markGlobalSummitPaid(params: {
  orderId: string;
  cfOrderId?: string;
  amount?: number;
  tags?: Record<string, string>;
  email?: string;
  phone?: string;
}): Promise<{
  marked: boolean;
  docId?: string;
  data?: Record<string, unknown>;
}> {
  const tags = params.tags || {};
  const docId = asString(tags.docId) || asString(tags.registrationId) || params.orderId;
  const registrationId = asString(tags.registrationId) || docId;
  const email = (asString(tags.email) || asString(params.email)).toLowerCase();
  const phone = asString(tags.phone) || asString(params.phone);
  const countryDial = asString(tags.countryDial);
  const name = asString(tags.name);
  const category = asString(tags.category);
  const ageDivision = asString(tags.ageDivision);

  const paidData: Record<string, unknown> = {
    registrationId,
    docId,
    payment_status: 'PAID',
    status: 'REGISTERED_PAID',
    cashfree_order_id: params.orderId,
    cf_order_id: params.cfOrderId || '',
    contestName: 'The Annual Global Literature Summit 2026',
    entriesAllowed: 2,
    updated_at: new Date().toISOString(),
  };

  if (typeof params.amount === 'number' && params.amount > 0) paidData.amount = params.amount;
  if (email) paidData.email = email;
  if (phone) paidData.whatsapp = phone;
  if (countryDial) paidData.countryDial = countryDial;
  if (name) paidData.fullName = name;
  if (category) paidData.category = category;
  if (ageDivision) paidData.ageDivision = ageDivision;

  // 1. Fast write via Firebase Web SDK (<300ms)
  try {
    await Promise.race([
      setDoc(
        doc(db, GLOBAL_SUMMIT_COLLECTION, docId),
        {
          ...paidData,
          paidAt: serverTimestamp(),
        },
        { merge: true }
      ),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 2500)),
    ]);
  } catch {
    // ignore Web SDK error and let Admin SDK attempt below
  }

  // 2. Non-blocking Admin SDK write
  void (async () => {
    try {
      const firestore = getAdminDb();
      if (firestore) {
        await firestore
          .collection(GLOBAL_SUMMIT_COLLECTION)
          .doc(docId)
          .set(
            {
              ...paidData,
              cashfree_order_ids: admin.firestore.FieldValue.arrayUnion(params.orderId),
              paidAt: admin.firestore.FieldValue.serverTimestamp(),
            },
            { merge: true }
          );
      }
    } catch {
      // ignore
    }
  })();

  return {
    marked: true,
    docId,
    data: paidData,
  };
}

export async function markGlobalSummitFailed(params: {
  orderId: string;
  paymentStatus: string;
  reason?: string;
  tags?: Record<string, string>;
}): Promise<void> {
  const tags = params.tags || {};
  const docId = asString(tags.docId) || asString(tags.registrationId) || params.orderId;
  if (!docId) return;

  const failData: Record<string, unknown> = {
    last_failed_order_id: params.orderId,
    last_payment_event: params.paymentStatus,
    last_payment_failure_reason: params.reason || '',
    updated_at: new Date().toISOString(),
  };

  try {
    const firestore = getAdminDb();
    if (firestore) {
      const ref = firestore.collection(GLOBAL_SUMMIT_COLLECTION).doc(docId);
      const snap = await ref.get();
      // Never downgrade an already PAID registration
      if (snap.exists && snap.data()?.payment_status === 'PAID') {
        return;
      }
      await ref.set(
        {
          ...failData,
          payment_status: params.paymentStatus,
        },
        { merge: true }
      );
    }
  } catch {
    // ignore
  }
}
