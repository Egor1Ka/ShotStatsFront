import type { SavedSession, SessionSource, Zones } from "./types";

const getBackendUrl = (): string => {
  if (typeof window === "undefined") {
    return process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:9000";
  }
  return process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:9000";
};

const getApiPrefix = (): string =>
  process.env.NEXT_PUBLIC_API_PREFIX ?? "";

function backendFetch(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  const base = getBackendUrl().replace(/\/$/, "");
  const prefix = getApiPrefix().replace(/\/$/, "");
  const url = prefix ? `${base}${prefix}${path}` : `${base}${path}`;
  return fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
}

export interface BackendSession {
  id: string;
  timestamp: string;
  source: SessionSource;
  shots_made: number;
  shots_total: number;
  accuracy: number;
  zones: Zones;
}

function toSavedSession(raw: BackendSession): SavedSession {
  return {
    id: raw.id,
    timestamp: typeof raw.timestamp === "string" ? new Date(raw.timestamp).getTime() : raw.timestamp,
    source: raw.source,
    shots_made: raw.shots_made,
    shots_total: raw.shots_total,
    accuracy: raw.accuracy,
    zones: raw.zones ?? {},
  };
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar: string | null;
}

export function getLoginUrl(): string {
  const base = getBackendUrl().replace(/\/$/, "");
  const prefix = getApiPrefix().replace(/\/$/, "");
  return prefix ? `${base}${prefix}/auth/google` : `${base}/auth/google`;
}

export function getLogoutUrl(): string {
  const base = getBackendUrl().replace(/\/$/, "");
  const prefix = getApiPrefix().replace(/\/$/, "");
  return prefix ? `${base}${prefix}/auth/logout` : `${base}/auth/logout`;
}

export async function refreshAuth(): Promise<AuthUser | null> {
  const res = await backendFetch("/auth/refresh", { method: "POST" });
  if (!res.ok) return null;
  const data = (await res.json()) as { user: AuthUser };
  return data.user ?? null;
}

export async function createSession(payload: {
  source: SessionSource;
  shots_made: number;
  shots_total: number;
  accuracy: number;
  zones: Zones;
}): Promise<SavedSession> {
  const res = await backendFetch("/sessions", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = (await res.json()).error ?? res.statusText;
    throw new Error(err);
  }
  const raw = (await res.json()) as BackendSession;
  return toSavedSession(raw);
}

export async function getSessions(): Promise<SavedSession[]> {
  const res = await backendFetch("/sessions");
  if (!res.ok) {
    if (res.status === 401) return [];
    throw new Error((await res.json()).error ?? res.statusText);
  }
  const list = (await res.json()) as BackendSession[];
  return list.map(toSavedSession);
}

export async function getSessionById(id: string): Promise<SavedSession | null> {
  const res = await backendFetch(`/sessions/${id}`);
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error((await res.json()).error ?? res.statusText);
  }
  const raw = (await res.json()) as BackendSession;
  return toSavedSession(raw);
}

export async function deleteSession(id: string): Promise<void> {
  const res = await backendFetch(`/sessions/${id}`, { method: "DELETE" });
  if (!res.ok && res.status !== 204) {
    throw new Error((await res.json()).error ?? res.statusText);
  }
}

/** Billing: free tier usage and subscription state */
export interface BillingFree {
  periodKey: string;
  used: number;
  limit: number;
  remaining: number;
}

export interface BillingSubscription {
  hasActive: boolean;
  remainingCredits: number;
  expiresAt: string | null;
  entitlements: Record<string, unknown>;
}

export interface BillingSubscriptionRecord {
  id: string;
  userId: string;
  planCode: string;
  planVersion: number;
  planSnapshot: {
    name: string;
    billing: { durationDays: number; sessionCredits: number };
    entitlements: Record<string, unknown>;
  };
  status: string;
  totalCredits: number;
  remainingCredits: number;
  consumedCredits: number;
  startsAt: string | null;
  expiresAt: string | null;
  source: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface BillingStatus {
  accessSource: "subscription" | "free" | "none";
  free: BillingFree;
  subscription: BillingSubscription;
  activeSubscription: BillingSubscriptionRecord | null;
  queuedSubscriptions: BillingSubscriptionRecord[];
  entitlements: Record<string, unknown>;
}

export async function getBillingStatus(): Promise<BillingStatus> {
  const res = await backendFetch("/billing/status");
  if (!res.ok) {
    if (res.status === 401) throw new Error("Unauthorized");
    const data = (await res.json()) as { error?: string };
    throw new Error(data.error ?? "Failed to load billing status");
  }
  return res.json() as Promise<BillingStatus>;
}
