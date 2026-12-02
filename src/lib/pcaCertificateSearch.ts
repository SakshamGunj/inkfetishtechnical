import certificates from '@/data/pca_certificates.json';

export interface PCACertificate {
  srNo: number;
  name: string;
  pdfUrl: string;
}

export interface PCASearchHit extends PCACertificate {
  score: number;
  isApprox?: boolean;
}

export const PCA_CERTIFICATES: PCACertificate[] = certificates as PCACertificate[];

const strip = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** Lowercase, accents removed, punctuation -> space (retains Latin & digits) */
export const norm = (s: string) => strip(s).replace(/[^a-z0-9]+/g, ' ').trim();

/** Indian-name phonetic key so "Bindu/Bindhu", "Fatima/Fathima", "Nafisa/Nafisha", "Ashwin/Aswin" match cleanly */
export function phon(word: string): string {
  let w = strip(word).replace(/[^a-z]/g, '');
  w = w
    .replace(/ai|ei|ay|ey/g, 'i')
    .replace(/ph/g, 'f')
    .replace(/ck|q/g, 'k')
    .replace(/w/g, 'v')
    .replace(/z/g, 's')
    .replace(/x/g, 'ks')
    .replace(/h/g, '')
    .replace(/[yi]/g, 'i')
    .replace(/e/g, 'i')
    .replace(/[ou]/g, 'u')
    .replace(/(.)\1+/g, '$1');
  return w;
}

function lev(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const m = a.length;
  const n = b.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= n; j++) {
      let v = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, prev[j - 2] + 1);
      }
      cur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[n];
}

/** Full unbounded Damerau-Levenshtein similarity in [0, 1] for closest-match fallback */
function fullLevSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  const dist = lev(a, b, maxLen);
  return Math.max(0, 1 - dist / maxLen);
}

/** Dice coefficient on character bigrams in [0, 1] */
function bigramSimilarity(a: string, b: string): number {
  if (a.length < 2 || b.length < 2) return 0;
  const aBigrams = new Map<string, number>();
  for (let i = 0; i < a.length - 1; i++) {
    const bg = a.slice(i, i + 2);
    aBigrams.set(bg, (aBigrams.get(bg) || 0) + 1);
  }
  let overlap = 0;
  for (let i = 0; i < b.length - 1; i++) {
    const bg = b.slice(i, i + 2);
    const count = aBigrams.get(bg) || 0;
    if (count > 0) {
      overlap++;
      aBigrams.set(bg, count - 1);
    }
  }
  return (2 * overlap) / (a.length - 1 + (b.length - 1));
}

/** Character set overlap ratio in [0, 1] */
function charOverlapSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  const setA = new Set(a);
  const setB = new Set(b);
  let shared = 0;
  for (const ch of setA) {
    if (setB.has(ch)) shared++;
  }
  return shared / Math.max(setA.size, 1);
}

const isSubsequence = (q: string, t: string) => {
  let i = 0;
  for (let j = 0; j < t.length && i < q.length; j++) {
    if (t[j] === q[i]) i++;
  }
  return i === q.length;
};

interface IndexedCert {
  cert: PCACertificate;
  rawLower: string;
  full: string;
  compact: string;
  pcompact: string;
  tokens: string[];
  ptokens: string[];
}

const INDEX: IndexedCert[] = PCA_CERTIFICATES.map((cert) => {
  const full = norm(cert.name);
  const tokens = full.split(' ').filter(Boolean);
  const ptokens = tokens.map(phon);
  return {
    cert,
    rawLower: cert.name.toLowerCase(),
    full,
    compact: full.replace(/ /g, ''),
    pcompact: ptokens.join(''),
    tokens,
    ptokens,
  };
});

/** Score one query word/prefix against one name word (0 = no match, 100 = exact) */
function tokenScore(q: string, pq: string, t: string, pt: string): number {
  if (t === q) return 100;
  // Instant prefix match even on 1-2 characters (e.g. "s" -> Sakshi, "vi" -> Vijay)
  if (t.startsWith(q)) return 95 - Math.min(10, t.length - q.length);
  // Mid-word substring match starting at 2+ chars (e.g. "jay" -> Vijay)
  if (q.length >= 2 && t.includes(q)) return 76;

  if (q.length >= 3 && pq.length >= 2) {
    if (pt === pq) return 92;
    if (pt.startsWith(pq)) return 86 - Math.min(8, pt.length - pq.length);
  }

  if (q.length >= 3) {
    const max = q.length <= 5 ? 1 : q.length <= 8 ? 2 : 3;
    const pre = lev(q, t.slice(0, q.length), max);
    const whole = lev(q, t, max);
    const d = Math.min(pre + 0.5, whole);
    if (d <= max) return 78 - d * 10;
    if (pq.length >= 4) {
      const pd = Math.min(lev(pq, pt.slice(0, pq.length), 1) + 0.5, lev(pq, pt, 1));
      if (pd <= 1) return 66 - pd * 8;
    }
    if (isSubsequence(q, t)) return 36;
  }
  return 0;
}

/** Universal closest-match fallback score so ANY query always yields the best matching names */
function fallbackSimilarityScore(rawQ: string, q: string, qt: string[], qp: string[], x: IndexedCert): number {
  const qc = q.replace(/ /g, '') || rawQ;
  const pqc = qp.join('');

  // Best token-level similarity across all query words
  let tokenSum = 0;
  const queryWords = qt.length ? qt : [rawQ];
  for (let i = 0; i < queryWords.length; i++) {
    const qw = queryWords[i];
    const pqw = qp[i] || '';
    let bestWordSim = 0;

    for (let j = 0; j < x.tokens.length; j++) {
      const t = x.tokens[j];
      const pt = x.ptokens[j];
      const levSim = fullLevSimilarity(qw, t);
      const preLevSim = fullLevSimilarity(qw, t.slice(0, Math.min(t.length, qw.length + 1)));
      const bgSim = bigramSimilarity(qw, t);
      const chSim = charOverlapSimilarity(qw, t);
      const phonSim = pqw && pt ? fullLevSimilarity(pqw, pt) : 0;

      const combined = Math.max(levSim, preLevSim * 0.95) * 45 + bgSim * 30 + phonSim * 15 + chSim * 10;
      if (combined > bestWordSim) bestWordSim = combined;
    }
    tokenSum += bestWordSim;
  }

  const avgTokenScore = tokenSum / queryWords.length;
  const compactLev = fullLevSimilarity(qc, x.compact) * 40;
  const compactBg = bigramSimilarity(qc, x.compact) * 35;
  const compactPhon = pqc && x.pcompact ? fullLevSimilarity(pqc, x.pcompact) * 15 : 0;
  const compactChars = charOverlapSimilarity(qc, x.compact) * 10;
  const compactScore = compactLev + compactBg + compactPhon + compactChars;

  // Small bonus if first letter matches any token's first letter
  const firstChar = qc[0];
  const startsBonus = firstChar && x.tokens.some((t) => t[0] === firstChar) ? 5 : 0;

  return Math.max(avgTokenScore, compactScore) + startsBonus;
}

/**
 * Instant smart search:
 * 1. Returns strong matches starting from the first character or single word typed.
 * 2. Even if the user types heavy typos or non-matching text, ALWAYS returns the closest matched names.
 */
export function searchPCACertificates(query: string, limit = 10): PCASearchHit[] {
  const rawQ = query.trim().toLowerCase();
  if (!rawQ) return [];

  const q = norm(query);

  // Pure unicode query (e.g. Devanagari "अवि") where ASCII norm is empty
  if (!q) {
    const unicodeHits = INDEX.filter((x) => x.rawLower.includes(rawQ))
      .slice(0, limit)
      .map((x) => ({ ...x.cert, score: 100 }));
    if (unicodeHits.length > 0) return unicodeHits;

    // Fallback to closest Unicode character overlap
    return INDEX.map((x) => ({
      ...x.cert,
      score:
        fullLevSimilarity(rawQ, x.rawLower) * 60 +
        bigramSimilarity(rawQ, x.rawLower) * 25 +
        charOverlapSimilarity(rawQ, x.rawLower) * 15,
      isApprox: true,
    }))
      .sort((a, b) => b.score - a.score || a.srNo - b.srNo)
      .slice(0, Math.min(limit, 5));
  }

  // Typing a certificate serial number (e.g. "8" or "22")
  if (/^\d+$/.test(q)) {
    const numHits = INDEX.filter((x) => String(x.cert.srNo) === q || String(x.cert.srNo).startsWith(q))
      .sort((a, b) => {
        const aExact = String(a.cert.srNo) === q ? 1 : 0;
        const bExact = String(b.cert.srNo) === q ? 1 : 0;
        return bExact - aExact || a.cert.srNo - b.cert.srNo;
      })
      .slice(0, limit)
      .map((x) => ({ ...x.cert, score: String(x.cert.srNo) === q ? 100 : 90 }));

    if (numHits.length > 0) return numHits;

    // If number is out of range (e.g. "999"), return closest Sr No records
    const targetNum = parseInt(q, 10);
    return INDEX.map((x) => ({
      ...x.cert,
      score: 100 / (1 + Math.abs(x.cert.srNo - targetNum)),
      isApprox: true,
    }))
      .sort((a, b) => b.score - a.score || a.srNo - b.srNo)
      .slice(0, Math.min(limit, 5));
  }

  const qt = q.split(' ');
  const qp = qt.map(phon);
  const qc = q.replace(/ /g, '');
  const hits: PCASearchHit[] = [];

  for (const x of INDEX) {
    let sum = 0;
    let strong = 0;
    const used = new Set<number>();

    for (let i = 0; i < qt.length; i++) {
      let best = 0;
      let bj = -1;
      for (let j = 0; j < x.tokens.length; j++) {
        if (used.has(j)) continue;
        const s = tokenScore(qt[i], qp[i], x.tokens[j], x.ptokens[j]);
        if (s > best) {
          best = s;
          bj = j;
        }
      }
      if (bj >= 0) used.add(bj);
      if (best >= 60) strong++;
      sum += best;
    }

    let score = sum / qt.length;

    // Whole-string compact match without spaces (e.g. "vijaychaudhari")
    if (qc.length >= 3) {
      if (x.compact.startsWith(qc)) score = Math.max(score, 93);
      else if (x.compact.includes(qc)) score = Math.max(score, 80);
      else if (qc.length >= 4) {
        const max = qc.length <= 6 ? 1 : 2;
        const d = lev(qc, x.compact.slice(0, qc.length), max);
        if (d <= max) score = Math.max(score, 76 - d * 8);
      }
    }

    if (x.full === q) score += 12;
    else if (x.full.startsWith(q)) score += 7;
    if (qt.length > 1 && strong === qt.length) score += 5;

    if (x.rawLower.includes(rawQ)) score = Math.max(score, 85);

    if (score >= 34 && (strong > 0 || qt.length === 1 || score >= 60)) {
      hits.push({ ...x.cert, score });
    }
  }

  if (hits.length > 0) {
    hits.sort((a, b) => b.score - a.score || a.name.length - b.name.length || a.srNo - b.srNo);
    return hits.slice(0, limit);
  }

  // Always-return closest matches fallback when nothing directly matched
  const fallbackHits: PCASearchHit[] = INDEX.map((x) => ({
    ...x.cert,
    score: fallbackSimilarityScore(rawQ, q, qt, qp, x),
    isApprox: true,
  }));

  fallbackHits.sort((a, b) => b.score - a.score || a.name.length - b.name.length || a.srNo - b.srNo);
  return fallbackHits.slice(0, Math.min(limit, 5));
}

/** Highlight matching prefixes/substrings inside a writer's name for dropdown clarity */
export function highlightMatch(name: string, query: string): { text: string; match: boolean }[] {
  const qts = norm(query).split(' ').filter(Boolean);
  if (!qts.length) return [{ text: name, match: false }];

  const out: { text: string; match: boolean }[] = [];
  for (const part of name.split(/(\s+)/)) {
    const n = norm(part);
    const prefixQ = qts.find((t) => n && n.startsWith(t));
    if (prefixQ) {
      let seen = 0;
      let cut = 0;
      for (; cut < part.length && seen < prefixQ.length; cut++) {
        if (/[a-z0-9]/i.test(strip(part[cut]))) seen++;
      }
      out.push({ text: part.slice(0, cut), match: true }, { text: part.slice(cut), match: false });
    } else {
      const subQ = qts.find((t) => t.length >= 2 && n.includes(t));
      if (subQ) {
        const lowerPart = part.toLowerCase();
        const idx = lowerPart.indexOf(subQ);
        if (idx >= 0) {
          out.push(
            { text: part.slice(0, idx), match: false },
            { text: part.slice(idx, idx + subQ.length), match: true },
            { text: part.slice(idx + subQ.length), match: false }
          );
          continue;
        }
      }
      out.push({ text: part, match: false });
    }
  }
  return out.filter((s) => s.text);
}
