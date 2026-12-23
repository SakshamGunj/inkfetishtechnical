import { NextResponse } from 'next/server';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const authorName = typeof body.authorName === 'string' ? body.authorName.trim() : '';
    const whatsappNumber = typeof body.whatsappNumber === 'string' ? body.whatsappNumber.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';

    if (!authorName || !whatsappNumber || !email) {
      return NextResponse.json(
        { error: 'Please fill in your name, WhatsApp number, and email.' },
        { status: 400 }
      );
    }

    const nowIso = new Date().toISOString();
    const docData: Record<string, any> = {
      authorName,
      whatsappNumber,
      email,
      source: body.source || 'poetry_festival_s2',
      created_at: nowIso,
      createdAt: serverTimestamp(),
    };

    if (body.city) docData.city = String(body.city).trim();
    if (body.state) docData.state = String(body.state).trim();
    if (body.address) docData.address = String(body.address).trim();
    if (body.category) docData.category = String(body.category).trim();
    if (body.hearAbout) docData.hearAbout = String(body.hearAbout).trim();
    if (body.firstTime) docData.firstTime = String(body.firstTime).trim();

    const docRef = await addDoc(collection(db, 'poetry_festival_s2_registrations'), docData);

    return NextResponse.json({
      success: true,
      data: {
        id: docRef.id,
        authorName,
        whatsappNumber,
        email,
        created_at: nowIso,
      },
    });
  } catch (error: any) {
    console.error('Firebase registration error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to save registration to Firebase.' },
      { status: 500 }
    );
  }
}
