import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import admin, { getAdminDb } from '@/lib/firebase-admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const CSV_PATH = path.join(process.cwd(), 'data', 'love_at_minus_one_submissions.csv');
const TMP_CSV_PATH = path.join('/tmp', 'love_at_minus_one_submissions.csv');
const CSV_HEADER =
  'submission_id,submitted_at_ist,package,author_name,contact,entry_type,theme,entry_title,word_count,entry_content\n';

let writeQueue: Promise<void> = Promise.resolve();

function enqueueCsvWrite(task: () => Promise<void>): Promise<void> {
  const next = writeQueue.then(task, task);
  writeQueue = next.catch(() => {});
  return next;
}

async function appendCsvToPath(targetPath: string, row: string): Promise<void> {
  await fs.promises.mkdir(path.dirname(targetPath), { recursive: true });
  let needsHeader = !fs.existsSync(targetPath);
  if (!needsHeader) {
    const stat = await fs.promises.stat(targetPath);
    if (stat.size === 0) {
      needsHeader = true;
    }
  }
  if (needsHeader) {
    await fs.promises.writeFile(targetPath, CSV_HEADER, 'utf8');
  }
  await fs.promises.appendFile(targetPath, row + '\n', 'utf8');
}

function escapeCsvCell(value: string | number): string {
  const normalized = String(value ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  return `"${normalized.replace(/"/g, '""')}"`;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

interface SubmissionPayload {
  packageType?: unknown;
  authorName?: unknown;
  contact?: unknown;
  entryType?: unknown;
  theme?: unknown;
  entryTitle?: unknown;
  entryContent?: unknown;
  submissionNumber?: unknown;
  orderId?: unknown;
  website?: unknown;
}

export async function POST(req: Request) {
  let body: SubmissionPayload;
  try {
    body = (await req.json()) as SubmissionPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body. Expected JSON.' },
      { status: 400 }
    );
  }

  const website = typeof body.website === 'string' ? body.website.trim() : '';
  const packageTypeRaw = typeof body.packageType === 'string' ? body.packageType.trim().toLowerCase() : '';
  const authorName = typeof body.authorName === 'string' ? body.authorName.trim() : '';
  const contact = typeof body.contact === 'string' ? body.contact.trim() : '';
  const entryType =
    typeof body.entryType === 'string' && body.entryType.trim().length > 0
      ? body.entryType.trim().slice(0, 80)
      : 'Poetry';
  const theme =
    typeof body.theme === 'string' && body.theme.trim().length > 0
      ? body.theme.trim().slice(0, 120)
      : 'Open / Love at Minus One';
  const submissionNumber = body.submissionNumber === 2 ? 2 : 1;
  const orderId = typeof body.orderId === 'string' ? body.orderId.trim().slice(0, 100) : '';
  const entryTitle = typeof body.entryTitle === 'string' ? body.entryTitle.trim() : '';
  const entryContent =
    typeof body.entryContent === 'string'
      ? body.entryContent.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim()
      : '';

  // Silently drop bot submissions caught by the hidden honeypot without modifying CSV.
  if (website.length > 0) {
    const now = new Date();
    const safePackageType = packageTypeRaw === 'premium' ? 'premium' : 'standard';
    return NextResponse.json(
      {
        ok: true,
        submission: {
          submissionId: `LAMO-${safePackageType === 'premium' ? 'PRM' : 'STD'}-2027-000000`,
          submittedAt: now.toISOString(),
          submittedAtIst: new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            dateStyle: 'medium',
            timeStyle: 'medium',
          }).format(now),
          packageType: safePackageType,
          packageLabel: safePackageType === 'premium' ? 'Premium' : 'Standard',
          authorName,
          contact,
          entryType,
          theme,
          entryTitle,
          wordCount: countWords(entryContent),
          entryContent,
        },
      },
      { status: 200 }
    );
  }

  if (packageTypeRaw !== 'standard' && packageTypeRaw !== 'premium') {
    return NextResponse.json(
      { error: 'Please choose a valid package (Standard or Premium).', field: 'packageType' },
      { status: 400 }
    );
  }

  if (authorName.length < 2 || authorName.length > 120) {
    return NextResponse.json(
      { error: 'Author name must be between 2 and 120 characters.', field: 'authorName' },
      { status: 400 }
    );
  }

  if (contact.length > 120) {
    return NextResponse.json(
      { error: 'WhatsApp or email contact must be 120 characters or fewer.', field: 'contact' },
      { status: 400 }
    );
  }

  if (entryTitle.length < 2 || entryTitle.length > 200) {
    return NextResponse.json(
      { error: 'Entry title must be between 2 and 200 characters.', field: 'entryTitle' },
      { status: 400 }
    );
  }

  const wordCount = countWords(entryContent);
  if (wordCount < 10) {
    return NextResponse.json(
      { error: 'Your entry must contain at least 10 words.', field: 'entryContent' },
      { status: 400 }
    );
  }

  if (entryContent.length > 50000) {
    return NextResponse.json(
      { error: 'Your entry exceeds the 50,000 character limit.', field: 'entryContent' },
      { status: 400 }
    );
  }

  const packageType: 'standard' | 'premium' = packageTypeRaw;
  const packageLabel = packageType === 'premium' ? 'Premium' : 'Standard';
  const submissionId = `LAMO-${packageType === 'premium' ? 'PRM' : 'STD'}-2027-${crypto
    .randomBytes(3)
    .toString('hex')
    .toUpperCase()}`;

  const now = new Date();
  const submittedAt = now.toISOString();
  const submittedAtIst = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'medium',
  }).format(now);

  const csvRow = [
    escapeCsvCell(submissionId),
    escapeCsvCell(submittedAtIst),
    escapeCsvCell(packageLabel),
    escapeCsvCell(authorName),
    escapeCsvCell(contact),
    escapeCsvCell(entryType),
    escapeCsvCell(theme),
    escapeCsvCell(entryTitle),
    escapeCsvCell(wordCount),
    escapeCsvCell(entryContent),
  ].join(',');

  // Persist manuscript submission to Firebase Firestore (primary) + CSV backup
  let savedToFirebase = false;
  const db = getAdminDb();
  if (db) {
    try {
      await db.collection('love_at_minus_one_submissions').doc(submissionId).set({
        submission_id: submissionId,
        submission_number: submissionNumber,
        order_id: orderId,
        submitted_at: submittedAt,
        submitted_at_ist: submittedAtIst,
        package_type: packageType,
        package_label: packageLabel,
        author_name: authorName,
        contact,
        entry_type: entryType,
        theme,
        entry_title: entryTitle,
        word_count: wordCount,
        entry_content: entryContent,
      });
      savedToFirebase = true;

      // Also mark matching lead as SUBMITTED if contact looks like a 10-digit phone
      const digits = contact.replace(/\D/g, '').slice(-10);
      if (digits.length === 10) {
        await db.collection('love_at_minus_one_leads').doc(`lamo_lead_${digits}`).set(
          {
            submission_id: submissionId,
            submission_ids: admin.firestore.FieldValue.arrayUnion(submissionId),
            submission_count: submissionNumber,
            stage: 'SUBMITTED',
            submitted_at: submittedAt,
            updated_at: submittedAt,
          },
          { merge: true }
        );
      }
    } catch (fbErr) {
      console.error('Failed to persist submission to Firestore:', fbErr);
    }
  }

  try {
    await enqueueCsvWrite(async () => {
      try {
        await appendCsvToPath(CSV_PATH, csvRow);
      } catch (err: unknown) {
        const code = (err as NodeJS.ErrnoException)?.code;
        if (code === 'EROFS' || code === 'EACCES') {
          await appendCsvToPath(TMP_CSV_PATH, csvRow);
        } else {
          throw err;
        }
      }
    });
  } catch (err) {
    console.error('Failed to persist submission to CSV:', err);
    if (!savedToFirebase) {
      return NextResponse.json(
        { error: 'Unable to save submission right now. Please try again.' },
        { status: 500 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      submission: {
        submissionId,
        submittedAt,
        submittedAtIst,
        packageType,
        packageLabel,
        authorName,
        contact,
        entryType,
        theme,
        entryTitle,
        wordCount,
        entryContent,
      },
    },
    { status: 201 }
  );
}
