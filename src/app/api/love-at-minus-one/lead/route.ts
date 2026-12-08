import { NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import { LAMO_PRICES } from '@/lib/loveAtMinusOneConfig';

export const runtime = 'nodejs';

function buildLeadDocId(phone: string, email: string): string {
  const digits = phone.replace(/\D/g, '').slice(-10);
  if (digits.length === 10) return `lamo_lead_${digits}`;
  const cleanEmail = email.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 28);
  return `lamo_lead_${cleanEmail || Date.now()}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.customerName || '').trim();
    const email = String(body.customerEmail || '').trim().toLowerCase();
    const phone = String(body.customerPhone || '').replace(/\D/g, '').slice(-10);
    const stage = String(body.stage || 'DETAILS_ENTERED').trim();
    const packageType =
      body.packageType === 'standard' || body.packageType === 'premium'
        ? body.packageType
        : '';
    const amount =
      packageType === 'premium'
        ? LAMO_PRICES.premium
        : packageType === 'standard'
        ? LAMO_PRICES.standard
        : null;
    const address = String(body.address || '').trim();
    const city = String(body.city || '').trim();
    const state = String(body.state || '').trim();
    const pincode = String(body.pincode || '').replace(/\D/g, '').slice(0, 6);

    if (!name && !email && !phone) {
      return NextResponse.json({ ok: false, error: 'Missing lead details' }, { status: 400 });
    }

    const db = getAdminDb();
    if (!db) {
      return NextResponse.json({ ok: false, error: 'Firestore unavailable' }, { status: 503 });
    }

    const leadId = buildLeadDocId(phone, email);
    const now = new Date().toISOString();

    const payload: Record<string, unknown> = {
      lead_id: leadId,
      source: 'love_at_minus_one_2027',
      stage,
      updated_at: now,
    };

    if (name) payload.name = name;
    if (email) payload.email = email;
    if (phone) payload.whatsapp = phone;
    if (packageType) {
      payload.package_type = packageType;
      payload.amount = amount;
    }
    if (address) payload.address = address;
    if (city) payload.city = city;
    if (state) payload.state = state;
    if (pincode) payload.pincode = pincode;

    const docRef = db.collection('love_at_minus_one_leads').doc(leadId);
    const existing = await docRef.get();
    if (!existing.exists) {
      payload.created_at = now;
    }

    await docRef.set(payload, { merge: true });

    return NextResponse.json({ ok: true, lead_id: leadId, stage });
  } catch (error) {
    console.error('Love at Minus One lead sync error:', error);
    return NextResponse.json({ ok: false, error: 'Failed to sync lead' }, { status: 500 });
  }
}
