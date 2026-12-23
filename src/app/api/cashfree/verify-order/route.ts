import { NextResponse } from 'next/server';
import { doc, setDoc } from 'firebase/firestore';
import { db as clientDb } from '@/lib/firebase';
import { getAdminDb } from '@/lib/firebase-admin';

// Force Node.js runtime — consistent with create-order
export const runtime = 'nodejs';

function getCashfreeBaseUrl(appId: string): string {
  if (process.env.CASHFREE_ENV === 'production') return 'https://api.cashfree.com';
  if (appId.startsWith('TEST')) return 'https://sandbox.cashfree.com';
  return 'https://api.cashfree.com';
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get('order_id');

  if (!orderId) {
    return NextResponse.json({ error: 'Missing order_id' }, { status: 400 });
  }

  const appId = process.env.CASHFREE_APP_ID;
  const secretKey = process.env.CASHFREE_SECRET_KEY;

  if (!appId || !secretKey) {
    return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
  }

  const baseUrl = getCashfreeBaseUrl(appId);

  try {
    // Fetch order status directly from Cashfree — the authoritative source
    const response = await fetch(`${baseUrl}/pg/orders/${orderId}`, {
      method: 'GET',
      headers: {
        'x-client-id': appId,
        'x-client-secret': secretKey,
        'x-api-version': '2025-01-01',
      },
      // Vercel: disable cache so we always get fresh status
      cache: 'no-store',
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Cashfree fetch error:', data);
      return NextResponse.json(
        { error: 'Failed to fetch order', details: data },
        { status: response.status }
      );
    }

    const orderStatus = data.order_status; // PAID | ACTIVE | EXPIRED | TERMINATED

    // If paid, persist to DB
    if (orderStatus === 'PAID') {
      const tags = data.order_tags || {};

      const db = getAdminDb();
      if (orderId.startsWith('pca_') && db) {
        try {
          await db.collection('people_choice_registrations').doc(orderId).set({
            order_id: orderId,
            cf_order_id: data.cf_order_id || '',
            email: tags.email || '',
            name: tags.name || '',
            whatsapp: tags.whatsapp || '',
            plan_amount: tags.plan || data.order_amount,
            payment_status: 'PAID',
            updated_at: new Date().toISOString(),
          }, { merge: true });
        } catch (err) {
          console.error('Firebase error updating paid people_choice order:', err);
        }
      } else if (!orderId.startsWith('bw_') && !orderId.startsWith('bwkit_') && !orderId.startsWith('iwl2_') && !orderId.startsWith('dkbook_')) {
        // Poetry Festival S2: Save payment record to Firebase
        try {
          await setDoc(doc(clientDb, 'poetry_festival_s2_payments', orderId), {
            order_id: orderId,
            cf_order_id: data.cf_order_id || '',
            email: tags.email || '',
            name: tags.name || '',
            whatsapp: tags.whatsapp || '',
            plan: tags.plan || 'single',
            amount: data.order_amount,
            source: tags.source || (orderId.startsWith('pfs3_') ? 'poetry_festival_s3' : 'poetry_festival_s2'),
            status: 'PAID',
            updated_at: new Date().toISOString(),
          }, { merge: true });
        } catch (err) {
          console.error('Firebase error saving poetry_festival_s2_payments:', err);
        }
      }
    } else if (
      (orderStatus === 'EXPIRED' || orderStatus === 'TERMINATED') &&
      (orderId.startsWith('pfs3_') || orderId.startsWith('pfs2_'))
    ) {
      try {
        await setDoc(doc(clientDb, 'poetry_festival_s2_payments', orderId), {
          order_id: orderId,
          status: orderStatus,
          updated_at: new Date().toISOString(),
        }, { merge: true });
      } catch (err) {
        console.error('Firebase error updating non-paid poetry_festival_s2_payments:', err);
      }
    }

    return NextResponse.json({
      order_id: orderId,
      order_status: orderStatus,
      order_amount: data.order_amount,
      order_tags: data.order_tags || {},
    });
  } catch (error) {
    console.error('Verify order error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
