/**
 * Contact and placeholder validators for ATS compatibility checks.
 */

const PLACEHOLDER_PATTERNS = [
  /your\s*name/i,
  /john\s*doe/i,
  /jane\s*doe/i,
  /jane\s*smith/i,
  /example\.com/i,
  /test@test/i,
  /lorem\s*ipsum/i,
  /123[-.\s]?456[-.\s]?7890/,
  /555[-.\s]?555[-.\s]?5555/,
  /000[-.\s]?000[-.\s]?0000/,
  /placeholder/i,
  /your\s*email/i,
  /your\s*phone/i,
];

export function isPlaceholderText(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return PLACEHOLDER_PATTERNS.some((pattern) => pattern.test(trimmed));
}

export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const trimmed = email.trim();
  // Standard RFC-like email validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

/**
 * International-friendly phone validation:
 * Accepts E.164, local, spaced, dashed, or parenthesized formats with 7–15 digits.
 */
export function isValidPhone(phone) {
  if (!phone || typeof phone !== 'string') return false;
  const trimmed = phone.trim();
  if (!/^[+\d()\s.-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  // Accept domain/path shorthand (e.g. linkedin.com/in/user) or full http(s) URL
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    return Boolean(parsed.hostname && parsed.hostname.includes('.'));
  } catch {
    return false;
  }
}

export function isValidLinkedInUrl(url) {
  if (!isValidUrl(url)) return false;
  return /linkedin\.com\/(in|pub|profile)\//i.test(url.trim());
}

export function isValidGitHubUrl(url) {
  if (!isValidUrl(url)) return false;
  return /github\.com\/[a-zA-Z0-9_-]+/i.test(url.trim());
}

