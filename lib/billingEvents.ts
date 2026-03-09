/** Event name for notifying that billing/usage data may have changed (e.g. after creating a session). */
export const BILLING_INVALIDATE_EVENT = "billing:invalidate";

/** Call after creating a session so the free-sessions banner and profile plan card refresh. */
export function notifyBillingUpdated(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(BILLING_INVALIDATE_EVENT));
}
