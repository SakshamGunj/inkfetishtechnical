export type GipcKitPackageId = 'without-book' | 'with-book';

const PAID_STATE_KEY = 'gipc_kit_paid_2026';
const LATEST_ORDER_KEY = 'gipc_kit_latest_order_2026';
const ORDER_IDS_KEY = 'gipc_kit_order_ids_2026';
const DRAFT_KEY = 'gipc_kit_draft_2026';
const CHALLENGE_SUBMIT_KEY = 'gipc_submitted_2026';

export interface GipcKitPaidReceipt {
  paid: true;
  orderId: string;
  packageId: GipcKitPackageId;
  packageName: string;
  amount: number;
  fullName: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  state: string;
  cityState: string;
  pincode: string;
  paidAt: string;
  verifiedAt: string;
  backendVerified?: boolean;
}

export interface GipcKitDraft {
  fullName?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  cityState?: string;
  pincode?: string;
  packageId?: GipcKitPackageId;
}

export function saveGipcKitPaidReceipt(
  receipt: Omit<GipcKitPaidReceipt, 'paid' | 'verifiedAt'>
): GipcKitPaidReceipt {
  const record: GipcKitPaidReceipt = {
    ...receipt,
    paid: true,
    verifiedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PAID_STATE_KEY, JSON.stringify(record));
    } catch {
      // ignore storage errors
    }
  }
  return record;
}

export function readGipcKitPaidReceipt(): GipcKitPaidReceipt | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PAID_STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GipcKitPaidReceipt>;
    if (
      parsed?.paid === true &&
      typeof parsed.orderId === 'string' &&
      parsed.orderId &&
      (parsed.packageId === 'without-book' || parsed.packageId === 'with-book')
    ) {
      const city = parsed.city || '';
      const state = parsed.state || '';
      return {
        paid: true,
        orderId: parsed.orderId,
        packageId: parsed.packageId,
        packageName:
          parsed.packageName ||
          (parsed.packageId === 'with-book'
            ? 'Premium Poet Kit (With Book)'
            : 'Essential Poet Kit (Without Book)'),
        amount: Number(parsed.amount || (parsed.packageId === 'with-book' ? 599 : 399)),
        fullName: parsed.fullName || '',
        whatsapp: parsed.whatsapp || '',
        email: parsed.email || '',
        address: parsed.address || '',
        city,
        state,
        cityState: parsed.cityState || [city, state].filter(Boolean).join(', '),
        pincode: parsed.pincode || '',
        paidAt: parsed.paidAt || parsed.verifiedAt || '',
        verifiedAt: parsed.verifiedAt || '',
        backendVerified: Boolean(parsed.backendVerified),
      };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function saveGipcKitDraft(draft: GipcKitDraft) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // ignore storage errors
  }
}

export function readGipcKitDraft(): GipcKitDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (raw) return JSON.parse(raw) as GipcKitDraft;

    // Fallback: prefill name/whatsapp/email from main challenge submission if present
    const challengeRaw = window.localStorage.getItem(CHALLENGE_SUBMIT_KEY);
    if (challengeRaw) {
      const c = JSON.parse(challengeRaw);
      return {
        fullName: c.fullName || '',
        whatsapp: c.whatsapp || '',
        email: c.email || '',
      };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function rememberGipcKitOrderId(orderId: string) {
  if (!orderId || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LATEST_ORDER_KEY, orderId);
    const existing = JSON.parse(window.localStorage.getItem(ORDER_IDS_KEY) || '[]');
    const list = Array.isArray(existing) ? existing.filter((x) => typeof x === 'string' && x !== orderId) : [];
    // Always keep most recent order ID first (index 0)
    window.localStorage.setItem(ORDER_IDS_KEY, JSON.stringify([orderId, ...list].slice(0, 8)));
  } catch {
    // ignore storage errors
  }
}

export function readRememberedGipcKitOrderIds(): string[] {
  if (typeof window === 'undefined') return [];
  const ids: string[] = [];
  try {
    const latest = window.localStorage.getItem(LATEST_ORDER_KEY);
    if (latest) ids.push(latest);
    const stored = JSON.parse(window.localStorage.getItem(ORDER_IDS_KEY) || '[]');
    if (Array.isArray(stored)) {
      ids.push(...stored.filter((x) => typeof x === 'string' && x));
    }
  } catch {
    // ignore storage errors
  }
  return Array.from(new Set(ids));
}

export interface GipcKitVerifyResult {
  paid: boolean;
  status?: string;
  orderId?: string;
  packageId?: GipcKitPackageId;
  packageName?: string;
  amount?: number;
  fullName?: string;
  email?: string;
  whatsapp?: string;
  address?: string;
  city?: string;
  state?: string;
  cityState?: string;
  pincode?: string;
  paidAt?: string;
  failureReason?: string;
}

export async function verifyGipcKitPaymentStatus(params: {
  orderId?: string;
  orderIds?: string[];
  phone?: string;
  email?: string;
}): Promise<GipcKitVerifyResult> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch('/api/great-indian-poetry-challenge/kit/verify-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        order_id: params.orderId,
        order_ids: params.orderIds,
        phone: params.phone,
        email: params.email,
      }),
      cache: 'no-store',
      signal: controller.signal,
    });
    const data = await res.json();
    const isPaid = data.order_status === 'PAID' || data.status === 'PAID';
    const pkgId: GipcKitPackageId | undefined =
      data.package_id === 'without-book'
        ? 'without-book'
        : data.package_id === 'with-book'
        ? 'with-book'
        : undefined;

    return {
      paid: isPaid,
      status: data.order_status || data.status,
      orderId: data.order_id,
      packageId: pkgId,
      packageName: data.package_name,
      amount: typeof data.order_amount === 'number' ? data.order_amount : undefined,
      fullName: data.full_name,
      email: data.email,
      whatsapp: data.whatsapp,
      address: data.address,
      city: data.city,
      state: data.state,
      cityState: data.city_state,
      pincode: data.pincode,
      paidAt: data.paid_at,
      failureReason: data.failure_reason || undefined,
    };
  } catch {
    return { paid: false, status: 'NETWORK_ERROR' };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function pollGipcKitPaymentStatus(params: {
  orderId?: string;
  orderIds?: string[];
  phone?: string;
  email?: string;
  attempts?: number;
}): Promise<GipcKitVerifyResult> {
  const maxAttempts = params.attempts ?? 4;
  let lastResult: GipcKitVerifyResult = { paid: false };
  for (let i = 0; i < maxAttempts; i++) {
    if (i > 0) {
      await new Promise((r) => setTimeout(r, i * 1000));
    }
    lastResult = await verifyGipcKitPaymentStatus(params);
    if (lastResult.paid) {
      return lastResult;
    }
    if (i >= 1 && (lastResult.status === 'FAILED' || lastResult.status === 'USER_DROPPED')) {
      return lastResult;
    }
  }
  return lastResult;
}
