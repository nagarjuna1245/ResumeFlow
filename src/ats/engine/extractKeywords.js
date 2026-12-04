import { KEYWORD_DICTIONARY } from '../config/keywordDictionary.js';
import { normalizeText } from '../utils/normalizeText.js';

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Checks whether a term/alias exists in normalized text with safe word boundaries
 * (handling special characters like C++, C#, .NET, Node.js, CI/CD).
 */
export function containsTerm(normalizedText, term) {
  if (!normalizedText || !term) return false;
  const cleanTerm = term.toLowerCase().trim();
  if (!cleanTerm) return false;
  const escaped = escapeRegex(cleanTerm);
  const regex = new RegExp(`(^|[^a-z0-9+#.])${escaped}(?=$|[^a-z0-9+#])`, 'i');
  return regex.test(normalizedText);
}

/**
 * Mode A: General Resume Keyword Extraction Engine
 * Identifies unique canonical skills, technologies, and soft skills present in the resume.
 */
export function extractKeywordsFromText(rawText) {
  const normalized = normalizeText(rawText);
  if (!normalized) {
    return {
      found: [],
      byCategory: {},
      canonicalSet: new Set(),
      relatedTermsPresent: [],
    };
  }

  const found = [];
  const canonicalSet = new Set();
  const byCategory = {};

  for (const entry of KEYWORD_DICTIONARY) {
    const matchedAlias = entry.aliases.find((alias) => containsTerm(normalized, alias));
    if (matchedAlias && !canonicalSet.has(entry.canonical)) {
      canonicalSet.add(entry.canonical);
      const item = {
        canonical: entry.canonical,
        category: entry.category,
        matchedAs: matchedAlias,
        related: entry.related || [],
      };
      found.push(item);
      if (!byCategory[entry.category]) {
        byCategory[entry.category] = [];
      }
      byCategory[entry.category].push(item);
    }
  }

  return {
    found,
    byCategory,
    canonicalSet,
  };
}
