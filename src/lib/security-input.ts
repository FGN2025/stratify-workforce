import DOMPurify from 'dompurify';

/** Briefings are formatted text, never active content or attributed markup. */
export function sanitizeBriefing(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'strong', 'em', 'h3', 'ul', 'li'],
    ALLOWED_ATTR: [],
  });
}

/** Uniform, cryptographically random codes; rejection avoids modulo bias. */
export function createRegistrationCode(): string {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  while (code.length < 8) {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    for (const byte of bytes) {
      if (byte >= 252) continue;
      code += alphabet[byte % alphabet.length];
      if (code.length === 8) break;
    }
  }
  return code;
}