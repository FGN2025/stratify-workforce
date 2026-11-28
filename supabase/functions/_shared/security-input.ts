export interface ConversationMessage {
  role: 'user' | 'assistant';
  content: string;
}

/** The caller may supply conversation, but never system/developer/tool roles. */
export function parseConversation(value: unknown): ConversationMessage[] | null {
  if (!Array.isArray(value) || value.length < 1 || value.length > 100) return null;
  const messages: ConversationMessage[] = [];
  let length = 0;
  for (const entry of value) {
    if (!entry || typeof entry !== 'object') return null;
    const { role, content } = entry as Record<string, unknown>;
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string' || !content.trim() || content.length > 16000) return null;
    length += content.length;
    if (length > 100000) return null;
    messages.push({ role, content });
  }
  return messages;
}

export function isChallengeReference(value: unknown): value is string {
  return typeof value === 'string' && /^[A-Za-z0-9][A-Za-z0-9_:-]{0,127}$/.test(value);
}

export function hasDispatchCredential(received: string | null, expected: unknown): boolean {
  return typeof expected === 'string' && /^[a-f0-9]{64}$/.test(expected) && received === expected;
}

export function canPublishInTenant(approvedTenant: unknown, requestedTenant: unknown): approvedTenant is string {
  return typeof approvedTenant === 'string' && approvedTenant.length > 0 &&
    (requestedTenant === undefined || requestedTenant === null || requestedTenant === approvedTenant);
}