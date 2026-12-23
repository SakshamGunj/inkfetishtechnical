import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';
import { doc, setDoc } from 'firebase/firestore';
import { db as clientDb } from '@/lib/firebase';
import { getAdminDb } from '@/lib/firebase-admin';
import { markSeptemberContestPaid } from '@/lib/septemberContestPayment';
import { markNovemberContestPaid } from '@/lib/novemberContestPayment';
import {
  markGlobalSummitFailed,
  markGlobalSummitPaid,
} from '@/lib/globalSummitPayment';
import { markIwcContestPaid } from '@/lib/iwcContestPayment';
import {
  markLoveAtMinusOneFailed,
  markLoveAtMinusOnePaid,
} from '@/lib/loveAtMinusOnePayment';
import {
  markGipcKitFailed,
  markGipcKitPaid,
} from '@/lib/gipcKitPayment';

// Force Node.js runtime for crypto support
export const runtime = 'nodejs';

const supabase = createClient(
  process.env.NEXT_PUBLIC_VITE_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_VITE_SUPABASE_ANON_KEY!
);

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-webhook-signature');
    const timestamp = request.headers.get('x-webhook-timestamp');
    const secretKey = process.env.CASHFREE_SECRET_KEY;

    if (!signature || !timestamp || !secretKey) {
      return NextResponse.json({ error: 'Missing security headers' }, { status: 400 });
    }

    // 1. VERIFY SIGNATURE (Security First)
    const dataToSign = timestamp + rawBody;
    const expectedSignature = crypto
      .createHmac('sha256', secretKey)
      .update(dataToSign)
      .digest('base64');

    if (signature !== expectedSignature) {
      console.error('Invalid Webhook Signature');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const payload = JSON.parse(rawBody);
    const order = payload.data?.order;
    const payment = payload.data?.payment;

    if (!order || !payment) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const orderId = order.order_id;
    const paymentStatus = payment.payment_status; // SUCCESS | FAILED | PENDING
    const tags = order.order_tags || {};

    console.log(`Webhook received for ${orderId}: ${paymentStatus}`);

    if (paymentStatus === 'SUCCESS') {
      const db = getAdminDb();

      // 2a. HOME DELIVERY ORDERS → Update Supabase
      if (orderId.startsWith('pfdlv_')) {
        try {
          const { error: dbError } = await supabase
            .from('poetry_festival_s2_delivery_orders')
            .update({
              status: 'PAID',
              cf_order_id: order.cf_order_id || '',
              updated_at: new Date().toISOString(),
            })
            .eq('order_id', orderId);

          if (dbError) {
            console.error('Webhook Supabase Delivery DB Error:', dbError.message);
          } else {
            console.log(`Supabase updated for delivery order: ${orderId}`);
          }
        } catch (dbErr) {
          console.error('Supabase webhook update error:', dbErr);
        }

      // 2b. THE MARGINS ORDERS → Insert to Supabase
      } else if (orderId.startsWith('margins_')) {
        const { error } = await supabase
          .from('the_margins_orders')
          .upsert({
            order_id: orderId,
            cf_order_id: order.cf_order_id,
            email: tags.email || '',
            name: tags.name || '',
            whatsapp: tags.whatsapp || '',
            address: tags.address || '',
            city: tags.city || '',
            state: tags.state || '',
            pincode: tags.pincode || '',
            quantity: parseInt(tags.qty || '1', 10),
            amount: order.order_amount,
            status: 'PAID',
            updated_at: new Date().toISOString(),
          }, { onConflict: 'order_id' });

        if (error) {
          console.error('Webhook Supabase Margins DB Error:', error.message);
          return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
        }

      // 2b2. SEPTEMBER WRITING CONTEST → mark Firestore registration PAID
      } else if (orderId.startsWith('sept_contest_')) {
        try {
          const marked = await markSeptemberContestPaid({
            orderId,
            cfOrderId: order.cf_order_id || '',
            tags: {
              registrationId: tags.registrationId || '',
              uid: tags.uid || '',
              email: tags.email || '',
            },
            email: tags.email || payload.data?.customer_details?.customer_email || '',
            uid: tags.uid || '',
          });
          console.log(`September contest webhook ${orderId}: marked=${marked}`);
        } catch (err) {
          console.error('Failed to mark September contest paid from webhook', err);
        }

      // 2b3. NOVEMBER POETRY & WRITING CONTEST → mark Firestore registration PAID in background
      } else if (orderId.startsWith('nov_contest_')) {
        try {
          const result = await markNovemberContestPaid({
            orderId,
            cfOrderId: String(order.cf_order_id || ''),
            amount: Number(order.order_amount || 0),
            tags: {
              registrationId: tags.registrationId || '',
              docId: tags.docId || '',
              tier: tags.tier || '',
              name: tags.name || payload.data?.customer_details?.customer_name || '',
              email: tags.email || '',
              phone: tags.phone || '',
            },
            email: tags.email || payload.data?.customer_details?.customer_email || '',
            phone: tags.phone || payload.data?.customer_details?.customer_phone || '',
          });
          console.log(`November contest webhook ${orderId}: marked=${result.marked}, docId=${result.docId}`);
        } catch (err) {
          console.error('Failed to mark November contest paid from webhook', err);
        }

      // 2b3b. GLOBAL LITERATURE SUMMIT 2026 → mark Firestore registration PAID in background
      } else if (orderId.startsWith('gls26_')) {
        try {
          const result = await markGlobalSummitPaid({
            orderId,
            cfOrderId: String(order.cf_order_id || ''),
            amount: Number(order.order_amount || 0),
            tags: {
              registrationId: tags.registrationId || '',
              docId: tags.docId || '',
              name: tags.name || payload.data?.customer_details?.customer_name || '',
              email: tags.email || '',
              phone: tags.phone || '',
              countryDial: tags.countryDial || '',
              category: tags.category || '',
              ageDivision: tags.ageDivision || '',
            },
            email: tags.email || payload.data?.customer_details?.customer_email || '',
            phone: tags.phone || payload.data?.customer_details?.customer_phone || '',
          });
          console.log(`Global Literature Summit webhook ${orderId}: marked=${result.marked}, docId=${result.docId}`);
        } catch (err) {
          console.error('Failed to mark Global Literature Summit paid from webhook', err);
        }

      // 2b4. INDIAN WRITERS CHAMPIONSHIP → mark Firestore registration PAID in background
      } else if (orderId.startsWith('iwc_contest_')) {
        try {
          const result = await markIwcContestPaid({
            orderId,
            cfOrderId: String(order.cf_order_id || ''),
            amount: Number(order.order_amount || 0),
            tags: {
              registrationId: tags.registrationId || '',
              docId: tags.docId || '',
              tier: tags.tier || '',
              name: tags.name || payload.data?.customer_details?.customer_name || '',
              email: tags.email || '',
              phone: tags.phone || '',
              age: tags.age || '',
            },
            email: tags.email || payload.data?.customer_details?.customer_email || '',
            phone: tags.phone || payload.data?.customer_details?.customer_phone || '',
          });
          console.log(`Indian Writers Championship webhook ${orderId}: marked=${result.marked}, docId=${result.docId}`);
        } catch (err) {
          console.error('Failed to mark Indian Writers Championship paid from webhook', err);
        }

      // 2b5. LOVE AT MINUS ONE 2027 → mark Firestore order & lead PAID
      } else if (orderId.startsWith('lamo27_')) {
        try {
          const result = await markLoveAtMinusOnePaid({
            orderId,
            cfOrderId: String(order.cf_order_id || ''),
            amount: Number(order.order_amount || 0),
            tags,
            email: tags.email || payload.data?.customer_details?.customer_email || '',
            phone: tags.whatsapp || payload.data?.customer_details?.customer_phone || '',
            source: 'webhook',
          });
          console.log(`Love at Minus One webhook ${orderId}: marked=${result.marked}, leadId=${result.leadId}`);
        } catch (err) {
          console.error('Failed to mark Love at Minus One paid from webhook', err);
        }

      // 2b6. GREAT INDIAN FREE POETRY CHALLENGE OFFICIAL KIT → mark Firestore order & lead PAID
      } else if (orderId.startsWith('gipckit_')) {
        try {
          const result = await markGipcKitPaid({
            orderId,
            cfOrderId: String(order.cf_order_id || ''),
            amount: Number(order.order_amount || 0),
            tags,
            email: tags.email || payload.data?.customer_details?.customer_email || '',
            phone: tags.whatsapp || payload.data?.customer_details?.customer_phone || '',
            source: 'webhook',
          });
          console.log(`GIPC Kit webhook ${orderId}: marked=${result.marked}, leadId=${result.leadId}`);
        } catch (err) {
          console.error('Failed to mark GIPC Kit paid from webhook', err);
        }

      // 2c. PEOPLE'S CHOICE AWARD → Update Firebase Firestore
      } else if (orderId.startsWith('pca_')) {
        console.log(`People's Choice Award payment confirmed: ${orderId}`);
        const db = getAdminDb();
        if (db) {
          try {
            await db.collection('people_choice_registrations').doc(orderId).set({
              cf_order_id: order.cf_order_id || '',
              payment_status: 'PAID',
              updated_at: new Date().toISOString(),
            }, { merge: true });
            console.log(`Updated PCA registration ${orderId} to PAID in Firebase`);
          } catch (err) {
            console.error('Failed to update PCA order in Firebase', err);
          }
        }

      // 2d. DANIYA KHAN PRE-ORDERS → Insert to Firebase Firestore
      } else if (orderId.startsWith('dkbook_')) {
        console.log(`Daniya Khan Pre-order Payment Confirmed: ${orderId}`);
        if (db) {
          try {
            await db.collection('daniya_khan_preorders').doc(orderId).set({
              order_id: orderId,
              cf_order_id: order.cf_order_id || '',
              customer_name: tags.name || '',
              customer_email: tags.email || '',
              customer_phone: tags.phone || tags.whatsapp || '',
              address: tags.address || '',
              pincode: tags.pincode || '',
              city: tags.city || '',
              state: tags.state || '',
              bundle: tags.bundle || 'standard',
              amount: order.order_amount,
              currency: 'INR',
              order_status: 'PAID',
              updated_at: new Date().toISOString(),
            }, { merge: true });
            console.log(`Saved Daniya Khan pre-order ${orderId} to Firebase Firestore`);
          } catch (err) {
            console.error('Failed to save Daniya Khan order to Firebase', err);
          }
        }

      // 2d2. DANIYA KHAN PDF E-BOOK ORDERS → Insert to Firebase Firestore
      } else if (orderId.startsWith('dkpdf_')) {
        console.log(`Daniya Khan PDF Order Payment Confirmed: ${orderId}`);
        if (db) {
          try {
            await db.collection('daniya_khan_pdf_orders').doc(orderId).set({
              order_id: orderId,
              cf_order_id: order.cf_order_id || '',
              customer_email: tags.email || '',
              customer_name: tags.name || '',
              customer_phone: tags.phone || tags.whatsapp || '',
              bundle: tags.bundle || 'pdf_only',
              quantity: parseInt(tags.quantity || '1', 10),
              amount: order.order_amount,
              currency: 'INR',
              order_status: 'PAID',
              download_unlocked: true,
              updated_at: new Date().toISOString(),
            }, { merge: true });
            console.log(`Saved Daniya Khan PDF order ${orderId} to Firebase Firestore`);
          } catch (err) {
            console.error('Failed to save Daniya Khan PDF order to Firebase', err);
          }
        }

      // 2e. IWL SEASON 2 REGISTRATIONS → Update in Firebase Firestore
      } else if (orderId.startsWith('iwl2_')) {
        console.log(`IWL Season 2 Registration Confirmed: ${orderId}`);
        if (db) {
          try {
            await db.collection('iwl_registrations').doc(orderId).set({
              cf_order_id: order.cf_order_id || '',
              payment_status: 'PAID',
              updated_at: new Date().toISOString(),
            }, { merge: true });
            console.log(`Updated IWL Season 2 registration ${orderId} to PAID in Firebase`);
          } catch (err) {
            console.error('Failed to update IWL Season 2 order in Firebase', err);
          }
        }

      // 2d. BHARAT WRITES ORDERS → Insert to Firebase
      } else if (orderId.startsWith('bw_')) {
        if (db) {
          try {
            await db.collection('bharat_writes_registrations').doc(orderId).set({
              order_id: orderId,
              cf_order_id: order.cf_order_id,
              email: tags.email || '',
              authorName: tags.name || '',
              whatsappNumber: tags.whatsapp || '',
              plan: tags.plan || 'single',
              amount: order.order_amount,
              status: 'PAID',
              updated_at: new Date().toISOString(),
            }, { merge: true });
          } catch (firebaseErr: any) {
            console.error('Webhook Firebase DB Error:', firebaseErr.message);
            return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
          }
        } else {
          console.error('Firebase Admin DB is not initialized.');
        }

      // 2e. BHARAT WRITES KIT ORDERS → Insert to Firebase
      } else if (orderId.startsWith('bwkit_')) {
        if (db) {
          try {
            await db.collection('bharat_writes_kit_orders').doc(orderId).set({
              order_id: orderId,
              cf_order_id: order.cf_order_id,
              email: tags.email || '',
              name: tags.name || '',
              whatsapp: tags.whatsapp || '',
              address: tags.address || '',
              city: tags.city || '',
              state: tags.state || '',
              pincode: tags.pincode || '',
              amount: order.order_amount,
              status: 'PAID',
              updated_at: new Date().toISOString(),
            }, { merge: true });
          } catch (firebaseErr: any) {
            console.error('Webhook Firebase DB Error (bwkit):', firebaseErr.message);
            return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
          }
        } else {
          console.error('Firebase Admin DB is not initialized.');
        }

      // 2f. SUNO BHARAT ANTHOLOGY ORDERS → Insert to Firebase
      } else if (orderId.startsWith('sunobharat_')) {
        if (db) {
          try {
            await db.collection('suno_bharat_orders').doc(orderId).set({
              order_id: orderId,
              cf_order_id: order.cf_order_id || '',
              email: tags.email || '',
              name: tags.name || '',
              whatsapp: tags.whatsapp || '',
              address: tags.address || '',
              city: tags.city || '',
              state: tags.state || '',
              pincode: tags.pincode || '',
              amount: order.order_amount,
              bought_certificate: tags.cert === 'yes',
              bought_portfolio: tags.port === 'yes',
              status: 'PAID',
              updated_at: new Date().toISOString(),
            }, { merge: true });
          } catch (firebaseErr: any) {
            console.error('Webhook Firebase DB Error (sunobharat):', firebaseErr.message);
            return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
          }
        }

      // 2g. SUNO BHARAT UPSELL ORDERS → Update Parent Order in Firebase
      } else if (orderId.startsWith('sbupg_')) {
        const parentOrderId = tags.parent_order_id;
        const upgradeType = tags.upgrade_type;
        if (db && parentOrderId && upgradeType) {
          try {
            const updateData: Record<string, any> = {
              updated_at: new Date().toISOString(),
            };
            if (upgradeType === 'cert') updateData.bought_certificate = true;
            if (upgradeType === 'port') updateData.bought_portfolio = true;
            await db.collection('suno_bharat_orders').doc(parentOrderId).set(updateData, { merge: true });
          } catch (firebaseErr: any) {
            console.error('Webhook Firebase DB Error (sbupg):', firebaseErr.message);
          }
        }

      // 2d. ORIGINAL POETRY FESTIVAL ORDERS → Update Firebase
      } else {
        try {
          await setDoc(doc(clientDb, 'poetry_festival_s2_payments', orderId), {
            order_id: orderId,
            cf_order_id: order.cf_order_id || '',
            email: tags.email || '',
            name: tags.name || '',
            whatsapp: tags.whatsapp || '',
            plan: tags.plan || 'single',
            amount: order.order_amount,
            status: 'PAID',
            updated_at: new Date().toISOString(),
          }, { merge: true });
        } catch (firebaseErr: any) {
          console.error('Webhook Firebase DB Error (pfs2):', firebaseErr?.message || firebaseErr);
          return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
        }
      }
    } else if (
      orderId.startsWith('lamo27_') &&
      (paymentStatus === 'FAILED' || paymentStatus === 'USER_DROPPED' || paymentStatus === 'CANCELLED')
    ) {
      await markLoveAtMinusOneFailed({
        orderId,
        paymentStatus,
        reason: String(payment.payment_message || ''),
        tags,
      });
    } else if (
      orderId.startsWith('gls26_') &&
      (paymentStatus === 'FAILED' || paymentStatus === 'USER_DROPPED' || paymentStatus === 'CANCELLED')
    ) {
      await markGlobalSummitFailed({
        orderId,
        paymentStatus,
        reason: String(payment.payment_message || ''),
        tags,
      });
    } else if (
      orderId.startsWith('gipckit_') &&
      (paymentStatus === 'FAILED' || paymentStatus === 'USER_DROPPED' || paymentStatus === 'CANCELLED')
    ) {
      await markGipcKitFailed({
        orderId,
        paymentStatus,
        reason: String(payment.payment_message || ''),
        tags,
      });
    } else if (
      (orderId.startsWith('pfs3_') || orderId.startsWith('pfs2_')) &&
      (paymentStatus === 'FAILED' || paymentStatus === 'USER_DROPPED' || paymentStatus === 'CANCELLED')
    ) {
      try {
        await setDoc(doc(clientDb, 'poetry_festival_s2_payments', orderId), {
          order_id: orderId,
          cf_order_id: order.cf_order_id || '',
          email: tags.email || '',
          name: tags.name || '',
          whatsapp: tags.whatsapp || '',
          plan: tags.plan || 'single',
          amount: order.order_amount,
          source: tags.source || (orderId.startsWith('pfs3_') ? 'poetry_festival_s3' : 'poetry_festival_s2'),
          status: paymentStatus,
          failure_reason: String(payment.payment_message || ''),
          updated_at: new Date().toISOString(),
        }, { merge: true });
      } catch (firebaseErr: any) {
        console.error('Webhook Firebase DB Error (pfs failed/dropped):', firebaseErr?.message || firebaseErr);
      }
    }

    return NextResponse.json({ received: true }, { status: 200 });

  } catch (error) {
    console.error('Webhook processing error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
