import { NextRequest, NextResponse } from 'next/server';
import https from 'https';
import http from 'http';
import certificates from '@/data/pca_certificates.json';

export const runtime = 'nodejs';

interface PCACertRecord {
  srNo: number;
  name: string;
  pdfUrl: string;
}

function fetchPdfBuffer(url: string, redirectsLeft = 5): Promise<{ buffer: Buffer; contentType: string }> {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    client
      .get(
        url,
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Inkfetish-PCA-Certificate-Portal/1.0)',
            Accept: 'application/pdf,*/*',
          },
        },
        (res) => {
          if (
            res.statusCode &&
            res.statusCode >= 300 &&
            res.statusCode < 400 &&
            res.headers.location &&
            redirectsLeft > 0
          ) {
            const nextUrl = new URL(res.headers.location, url).toString();
            res.resume();
            return resolve(fetchPdfBuffer(nextUrl, redirectsLeft - 1));
          }

          if (res.statusCode !== 200) {
            res.resume();
            return reject(new Error(`Upstream PDF returned HTTP ${res.statusCode}`));
          }

          const chunks: Buffer[] = [];
          res.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
          res.on('end', () => {
            resolve({
              buffer: Buffer.concat(chunks),
              contentType: res.headers['content-type'] || 'application/pdf',
            });
          });
          res.on('error', reject);
        }
      )
      .on('error', reject);
  });
}

/**
 * GET /api/people-choice/certificate/download?srNo=1
 * Streams the official People's Choice Award 2026 certificate PDF directly as an attachment
 * so mobile (iOS Safari, Android Chrome) and desktop browsers save the file cleanly.
 */
export async function GET(req: NextRequest) {
  const srNoParam = req.nextUrl.searchParams.get('srNo');
  const srNo = Number(srNoParam);

  if (!Number.isInteger(srNo) || srNo < 1) {
    return NextResponse.json({ error: 'Invalid certificate serial number' }, { status: 400 });
  }

  const record = (certificates as PCACertRecord[]).find((c) => c.srNo === srNo);
  if (!record) {
    return NextResponse.json({ error: 'Certificate not found' }, { status: 404 });
  }

  try {
    const { buffer, contentType } = await fetchPdfBuffer(record.pdfUrl);

    const safeName =
      record.name
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || `Participant_${record.srNo}`;
    const filename = `Peoples_Choice_Award_2026_Certificate_${safeName}.pdf`;

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type': contentType.includes('pdf') ? contentType : 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': buffer.length.toString(),
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (err) {
    console.error('Error streaming PCA certificate PDF:', err);
    // Fallback to direct cloud PDF link if server fetch fails
    return NextResponse.redirect(record.pdfUrl, { status: 302 });
  }
}
