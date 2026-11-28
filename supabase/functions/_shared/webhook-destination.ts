/** Only an exact administrator-approved public HTTPS address can receive notices. */
export function publicWebhookUrl(value: unknown): string | null {
  if (typeof value !== 'string' || value.length > 2048) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || url.hash ||
        (url.port && url.port !== '443') ||
        !/^[a-z][a-z0-9-]*(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(url.hostname) ||
        /\.(local|internal|localhost|test|invalid)$/i.test(url.hostname)) return null;
    return value;
  } catch { return null; }
}

export function approvedWebhookDestination(subscription: {
  webhook_url: string; approved_url?: string | null;
  approved_by?: string | null; approved_at?: string | null;
}): boolean {
  return !!subscription.approved_by && !!subscription.approved_at &&
    subscription.approved_url === subscription.webhook_url &&
    publicWebhookUrl(subscription.webhook_url) !== null;
}