import { NextResponse } from 'next/server';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import admin, { getAdminDb } from '@/lib/firebase-admin';
import { GLOBAL_SUMMIT_COLLECTION } from '@/lib/globalSummitPayment';

export const runtime = 'nodejs';

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Database write timed out')), ms)
    ),
  ]);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      docId,
      registrationId,
      paidOrderId,
      fullName,
      email,
      whatsapp,
      countryDial,
      category,
      ageDivision,
      entry1Title,
      entry1Content,
      entry1Language,
      entry1WordCount,
      entry1LineCount,
      entry2Title,
      entry2Content,
      entry2Language,
      entry2WordCount,
      entry2LineCount,
    } = body;

    const cleanTitle1 = String(entry1Title || '').trim();
    const cleanContent1 = String(entry1Content || '').trim();
    const cleanTitle2 = String(entry2Title || '').trim();
    const cleanContent2 = String(entry2Content || '').trim();

    if (!cleanTitle1 || !cleanContent1) {
      return NextResponse.json(
        { error: 'Please enter both the title and writing content for Entry 1.' },
        { status: 400 }
      );
    }

    const hasAnyEntry2 = Boolean(cleanTitle2 || cleanContent2);
    if (hasAnyEntry2 && (!cleanTitle2 || !cleanContent2)) {
      return NextResponse.json(
        {
          error:
            'Please complete both the title and content for Entry 2, or clear Entry 2 to submit only Entry 1.',
        },
        { status: 400 }
      );
    }

    const finalRegId =
      String(registrationId || docId || '').trim() ||
      `GLS-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    const finalDocId = String(docId || finalRegId).trim();
    const entriesSubmitted = hasAnyEntry2 ? 2 : 1;
    const submittedAtIso = new Date().toISOString();

    const payload: Record<string, unknown> = {
      registrationId: finalRegId,
      docId: finalDocId,
      fullName: String(fullName || '').trim(),
      email: String(email || '').trim().toLowerCase(),
      whatsapp: String(whatsapp || '').trim(),
      countryDial: String(countryDial || '+91').trim(),
      category: String(category || 'Poetry, Quotes & Shayari').trim(),
      ageDivision: String(ageDivision || '').trim(),
      amount: 599,
      entriesAllowed: 2,
      entriesSubmitted,
      entry1Title: cleanTitle1,
      entry1Content: cleanContent1,
      entry1Language: String(entry1Language || 'English').trim(),
      entry1WordCount: Number(entry1WordCount || 0),
      entry1LineCount: Number(entry1LineCount || 0),
      status: 'SUBMITTED',
      payment_status: 'PAID',
      contestName: 'The Annual Global Literature Summit 2026',
      submittedAtIso,
      updated_at: submittedAtIso,
    };

    if (paidOrderId) {
      payload.cashfree_order_id = String(paidOrderId).trim();
    }

    if (hasAnyEntry2) {
      payload.entry2Title = cleanTitle2;
      payload.entry2Content = cleanContent2;
      payload.entry2Language = String(entry2Language || entry1Language || 'English').trim();
      payload.entry2WordCount = Number(entry2WordCount || 0);
      payload.entry2LineCount = Number(entry2LineCount || 0);
    }

    // 1. Primary write via Firebase Web SDK (matches november_writing_contest_2026 pattern)
    await withTimeout(
      setDoc(
        doc(db, GLOBAL_SUMMIT_COLLECTION, finalDocId),
        {
          ...payload,
          submittedAt: serverTimestamp(),
        },
        { merge: true }
      ),
      4000
    );

    // 2. Non-blocking Admin SDK mirror
    void (async () => {
      try {
        const firestore = getAdminDb();
        if (firestore) {
          await firestore
            .collection(GLOBAL_SUMMIT_COLLECTION)
            .doc(finalDocId)
            .set(
              {
                ...payload,
                submittedAt: admin.firestore.FieldValue.serverTimestamp(),
              },
              { merge: true }
            );
        }
      } catch {
        // ignore
      }
    })();

    return NextResponse.json({
      success: true,
      docId: finalDocId,
      registrationId: finalRegId,
      entriesSubmitted,
      submittedAtIso,
    });
  } catch (error: unknown) {
    console.error('Error submitting Global Literature Summit entry:', error);
    const message =
      error instanceof Error ? error.message : 'Failed to submit your entry. Please try again.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
