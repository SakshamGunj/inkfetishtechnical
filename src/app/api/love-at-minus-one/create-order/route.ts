import { NextResponse } from 'next/server';
import admin, { getAdminDb } from '@/lib/firebase-admin';
import {
  LAMO_LEADS_COLLECTION,
  LAMO_ORDERS_COLLECTION,
} from '@/lib/loveAtMinusOnePayment';
import { LAMO_PRICES } from '@/lib/loveAtMinusOneConfig';

export const runtime = 'nodejs';

const PACKAGE_PRICES: Record<'standard' | 'premium', number> = {
  standard: LAMO_PRICES.standard,
  premium: LAMO_PRICES.premium,
};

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
    const packageType = body.packageType === 'premium' ? 'premium' : 'standard';
    const rawName = String(body.customerName || '').trim();
    const customerEmail = String(body.customerEmail || '').trim().toLowerCase();
    const customerPhoneRaw = String(body.customerPhone || '').replace(/\D/g, '');
    const houseNo = String(body.houseNo || '').trim();
    const streetAddress = String(body.address || '').trim();
    const address = [houseNo, streetAddress].filter(Boolean).join(', ');
    const city = String(body.city || '').trim();
    const state = String(body.state || '').trim();
    const pincode = String(body.pincode || '').replace(/\D/g, '').slice(0, 6);

    if (!rawName || rawName.length < 2) {
      return NextResponse.json({ error: 'Please enter your author name.' }, { status: 400 });
    }
    if (!customerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (customerPhoneRaw.length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit WhatsApp / mobile number.' },
        { status: 400 }
      );
    }
    if (packageType === 'premium' && (!address || !city || !state || pincode.length < 6)) {
      return NextResponse.json(
        {
          error:
            'Please complete your delivery address (street, city, state, and 6-digit PIN code) for the Premium Author Box.',
        },
        { status: 400 }
      );
    }

    const appId = process.env.CASHFREE_APP_ID;
    const secretKey = process.env.CASHFREE_SECRET_KEY;

    if (!appId || !secretKey) {
      return NextResponse.json({ error: 'Payment gateway configuration error.' }, { status: 500 });
    }

    // Authoritative server-side pricing
    const amount = PACKAGE_PRICES[packageType];
    const baseUrl = getCashfreeBaseUrl(appId);
    const cashfreeMode = baseUrl.includes('sandbox') ? 'sandbox' : 'production';
    const siteUrl = getSiteUrl(request);

    const phone10 = customerPhoneRaw.slice(-10);
    const leadId = `lamo_lead_${phone10}`;
    let cleanCfName = rawName.replace(/[^a-zA-Z0-9 ]/g, '').trim();
    if (cleanCfName.length < 3) cleanCfName = `${cleanCfName} Author`.trim();
    cleanCfName = cleanCfName.slice(0, 50);

    const randomPart = Math.random().toString(36).slice(2, 7);
    const orderId = `lamo27_${packageType === 'premium' ? 'prm' : 'std'}_${Date.now()}_${randomPart}`;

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
          customer_id: `lamo_${phone10}`,
          customer_name: cleanCfName,
          customer_email: customerEmail,
          customer_phone: phone10,
        },
        order_tags: {
          source: 'love_at_minus_one_2027',
          lead_id: leadId,
          package_type: packageType,
          name: rawName.slice(0, 50),
          email: customerEmail.slice(0, 50),
          whatsapp: phone10,
          address: address.slice(0, 100),
          city: city.slice(0, 50),
          state: state.slice(0, 50),
          pincode,
        },
        order_meta: {
          return_url: `${siteUrl}/love-at-minus-one/submit/${packageType}?order_id={order_id}&paid=1`,
          notify_url: `${siteUrl}/api/cashfree/webhook`,
        },
        order_note: `Love at Minus One 2027 (${
          packageType === 'premium' ? 'Premium Box' : 'Standard'
        }) - ${cleanCfName}`,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Cashfree Love at Minus One create-order error:', data);
      return NextResponse.json(
        { error: data.message || 'Failed to initiate Cashfree order.' },
        { status: response.status }
      );
    }

    // Non-blocking background write to Firestore (never slows down checkout launch)
    const db = getAdminDb();
    if (db) {
      const now = new Date().toISOString();
      void Promise.all([
        db.collection(LAMO_ORDERS_COLLECTION).doc(orderId).set({
          order_id: orderId,
          lead_id: leadId,
          package_type: packageType,
          amount,
          name: rawName,
          email: customerEmail,
          whatsapp: phone10,
          house_no: packageType === 'premium' ? houseNo : '',
          address: packageType === 'premium' ? address : '',
          city: packageType === 'premium' ? city : '',
          state: packageType === 'premium' ? state : '',
          pincode: packageType === 'premium' ? pincode : '',
          status: 'PENDING',
          created_at: now,
          updated_at: now,
        }),
        db
          .collection(LAMO_LEADS_COLLECTION)
          .doc(leadId)
          .set(
            {
              lead_id: leadId,
              source: 'love_at_minus_one_2027',
              name: rawName,
              email: customerEmail,
              whatsapp: phone10,
              package_type: packageType,
              amount,
              house_no: packageType === 'premium' ? houseNo : '',
              address: packageType === 'premium' ? address : '',
              city: packageType === 'premium' ? city : '',
              state: packageType === 'premium' ? state : '',
              pincode: packageType === 'premium' ? pincode : '',
              order_id: orderId,
              order_ids: admin.firestore.FieldValue.arrayUnion(orderId),
              stage: 'PAYMENT_INITIATED',
              updated_at: now,
            },
            { merge: true }
          ),
      ]).catch((dbErr) => {
        console.error('Failed to save PENDING Love at Minus One order:', dbErr);
      });
    }

    return NextResponse.json({
      payment_session_id: data.payment_session_id,
      order_id: data.order_id,
      cashfree_mode: cashfreeMode,
      amount,
      package_type: packageType,
    });
  } catch (error: any) {
    console.error('Love at Minus One create-order error:', error);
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
