const ORDER_KEY = 'lamo_2027_latest_order_id';
const ORDER_IDS_KEY = 'lamo_2027_order_ids';
const PAID_STATE_KEY = 'lamo_2027_paid_state';
const CHECKOUT_KEY = 'lamo_2027_author_checkout';

export interface LamoPaidState {
  paid: true;
  packageType: 'standard' | 'premium';
  orderId: string;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  verifiedAt: string;
}

export function saveLamoPaidState(state: Omit<LamoPaidState, 'paid' | 'verifiedAt'>) {
  if (typeof window === 'undefined') return;
  try {
    const record: LamoPaidState = {
      paid: true,
      packageType: state.packageType,
      orderId: state.orderId,
      customerName: state.customerName,
      customerPhone: state.customerPhone,
      customerEmail: state.customerEmail,
      verifiedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(PAID_STATE_KEY, JSON.stringify(record));
    // Also merge into checkout cache so SubmissionPortalClient auto-fills name/contact
    const existingRaw = window.localStorage.getItem(CHECKOUT_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : {};
    window.localStorage.setItem(
      CHECKOUT_KEY,
      JSON.stringify({
        ...existing,
        customerName: state.customerName || existing.customerName || '',
        customerPhone: state.customerPhone || existing.customerPhone || '',
        customerEmail: state.customerEmail || existing.customerEmail || '',
        packageType: state.packageType,
        orderId: state.orderId,
        paid: true,
      })
    );
  } catch {
    // ignore storage errors
  }
}

export function readLamoPaidState(): LamoPaidState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PAID_STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LamoPaidState>;
      if (parsed?.paid === true && (parsed.packageType === 'standard' || parsed.packageType === 'premium')) {
        return {
          paid: true,
          packageType: parsed.packageType,
          orderId: parsed.orderId || '',
          customerName: parsed.customerName,
          customerPhone: parsed.customerPhone,
          customerEmail: parsed.customerEmail,
          verifiedAt: parsed.verifiedAt || '',
        };
      }
    }
    // Fallback to checkout record if paid: true was already saved there
    const checkoutRaw = window.localStorage.getItem(CHECKOUT_KEY);
    if (checkoutRaw) {
      const parsed = JSON.parse(checkoutRaw);
      if (parsed?.paid === true && (parsed.packageType === 'standard' || parsed.packageType === 'premium')) {
        return {
          paid: true,
          packageType: parsed.packageType,
          orderId: parsed.orderId || '',
          customerName: parsed.customerName,
          customerPhone: parsed.customerPhone,
          customerEmail: parsed.customerEmail,
          verifiedAt: '',
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function readLamoCheckoutDraft(): {
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  packageType?: 'standard' | 'premium';
} | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CHECKOUT_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function readLamoSubmittedCount(packageType: 'standard' | 'premium'): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(`lamo_2027_submissions_${packageType}`);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
}

export function rememberLamoOrderId(orderId: string) {
  if (!orderId || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ORDER_KEY, orderId);
    const existing = JSON.parse(window.localStorage.getItem(ORDER_IDS_KEY) || '[]');
    const list = Array.isArray(existing) ? existing : [];
    if (!list.includes(orderId)) list.push(orderId);
    // Keep last 8 order IDs
    window.localStorage.setItem(ORDER_IDS_KEY, JSON.stringify(list.slice(-8)));
  } catch {
    // ignore storage errors
  }
}

export function readRememberedLamoOrderIds(): string[] {
  if (typeof window === 'undefined') return [];
  const ids: string[] = [];
  try {
    const latest = window.localStorage.getItem(ORDER_KEY);
    if (latest) ids.push(latest);
    const stored = JSON.parse(window.localStorage.getItem(ORDER_IDS_KEY) || '[]');
    if (Array.isArray(stored)) {
      ids.push(...stored.filter((x) => typeof x === 'string'));
    }
  } catch {
    // ignore
  }
  return Array.from(new Set(ids.filter(Boolean)));
}

export interface LamoVerifyResult {
  paid: boolean;
  status?: string;
  orderId?: string;
  packageType?: 'standard' | 'premium';
  failureReason?: string;
}

export async function verifyLamoPaymentStatus(params: {
  orderId?: string;
  orderIds?: string[];
  phone?: string;
  email?: string;
}): Promise<LamoVerifyResult> {
  try {
    const res = await fetch('/api/love-at-minus-one/verify-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        order_id: params.orderId,
        order_ids: params.orderIds,
        phone: params.phone,
        email: params.email,
      }),
      cache: 'no-store',
    });
    const data = await res.json();
    const isPaid = data.order_status === 'PAID' || data.status === 'PAID';
    return {
      paid: isPaid,
      status: data.order_status || data.status,
      orderId: data.order_id,
      packageType: data.package_type === 'premium' ? 'premium' : data.package_type === 'standard' ? 'standard' : undefined,
      failureReason: data.failure_reason || undefined,
    };
  } catch {
    return { paid: false, status: 'NETWORK_ERROR' };
  }
}

export async function pollLamoPaymentStatus(params: {
  orderId?: string;
  orderIds?: string[];
  phone?: string;
  email?: string;
  attempts?: number;
}): Promise<LamoVerifyResult> {
  const maxAttempts = params.attempts ?? 4;
  let lastResult: LamoVerifyResult = { paid: false };
  for (let i = 0; i < maxAttempts; i++) {
    if (i > 0) {
      await new Promise((r) => setTimeout(r, i * 1000));
    }
    lastResult = await verifyLamoPaymentStatus(params);
    if (lastResult.paid) {
      return lastResult;
    }
    // If bank explicitly returned FAILED or USER_DROPPED on attempt >= 2, stop polling early
    if (i >= 1 && (lastResult.status === 'FAILED' || lastResult.status === 'USER_DROPPED')) {
      return lastResult;
    }
  }
  return lastResult;
}
