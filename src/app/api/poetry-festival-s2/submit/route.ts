import { NextResponse } from 'next/server';
import { addDoc, collection, doc, getDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const authorName = typeof body.authorName === 'string' ? body.authorName.trim() : '';
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const whatsappNumber = typeof body.whatsappNumber === 'string' ? body.whatsappNumber.trim() : '';
    const poetryHtml = typeof body.poetryHtml === 'string' ? body.poetryHtml : '';
    const wordCount = typeof body.wordCount === 'number' ? body.wordCount : 0;
    const orderId = body.order_id ? String(body.order_id) : null;
    const poemNumber = typeof body.poem_number === 'number' ? body.poem_number : 1;

    if (!authorName || !title || !poetryHtml) {
      return NextResponse.json(
        { error: 'Author name, poem title, and poem content are required.' },
        { status: 400 }
      );
    }

    const nowIso = new Date().toISOString();
    const record = {
      authorName,
      title,
      email,
      whatsappNumber,
      poetryHtml,
      wordCount,
      status: body.status || 'pending',
      order_id: orderId,
      poem_number: poemNumber,
      source: body.source || 'poetry_festival_s2',
      created_at: nowIso,
      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(collection(db, 'poetry_festival_s2_submissions'), record);

    return NextResponse.json({
      success: true,
      data: {
        id: docRef.id,
        authorName,
        title,
        email,
        whatsappNumber,
        poetryHtml,
        wordCount,
        status: record.status,
        order_id: orderId,
        poem_number: poemNumber,
        created_at: nowIso,
      },
    });
  } catch (error: any) {
    console.error('Firebase poem submission error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to save submission to Firebase.' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing submission id.' }, { status: 400 });
    }

    const docSnap = await getDoc(doc(db, 'poetry_festival_s2_submissions', id));
    if (!docSnap.exists()) {
      return NextResponse.json({ error: 'Poem not found.' }, { status: 404 });
    }

    const data = docSnap.data() || {};
    return NextResponse.json({
      success: true,
      data: {
        id: docSnap.id,
        ...data,
        created_at: data.created_at || data.createdAt?.toDate?.()?.toISOString?.() || null,
      },
    });
  } catch (error: any) {
    console.error('Firebase fetch poem error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to fetch poem from Firebase.' },
      { status: 500 }
    );
  }
}
