import { KEYWORD_DICTIONARY } from '../config/keywordDictionary.js';
import { normalizeText } from '../utils/normalizeText.js';
import { containsTerm, extractKeywordsFromText } from './extractKeywords.js';

const REQUIRED_LINE_HINTS = /\b(required|must have|requirements|minimum|qualifications|essential|mandatory)\b/i;
const PREFERRED_LINE_HINTS = /\b(preferred|nice to have|bonus|plus|desirable|optional)\b/i;

/**
 * Mode B: Local Job Description Matching Engine
 * Extracts required vs preferred keywords from pasted JD, supports manual add/remove,
 * and compares strictly against actual resume text (never auto-inserts missing skills).
 */
export function matchJobDescription({
  resumeText = '',
  jobDescription = '',
  customRequired = [],
  removedKeywords = [],
}) {
  const jdClean = (jobDescription || '').trim();
  if (!jdClean) {
    return {
      hasJobDescription: false,
      matchPercentage: null,
      requiredKeywords: [],
      preferredKeywords: [],
      matchedKeywords: [],
      missingKeywords: [],
      importantMissingKeywords: [],
      partiallyMatchedKeywords: [],
      allExtractedKeywords: [],
    };
  }

  const resumeNormalized = normalizeText(resumeText);
  const resumeExtracted = extractKeywordsFromText(resumeText);
  const removedSet = new Set(removedKeywords.map((k) => k.toLowerCase()));

  // Split JD into lines/sentences to classify required vs preferred context
  const lines = jdClean.split(/\n+|(?<=[.!?])\s+/).filter(Boolean);
  const requiredSet = new Set();
  const preferredSet = new Set();
  const allJdMap = new Map();

  for (const line of lines) {
    const lineNorm = normalizeText(line);
    const isPref = PREFERRED_LINE_HINTS.test(lineNorm);
    const isReq = REQUIRED_LINE_HINTS.test(lineNorm);

    for (const entry of KEYWORD_DICTIONARY) {
      if (removedSet.has(entry.canonical.toLowerCase())) continue;
      if (entry.aliases.some((alias) => containsTerm(lineNorm, alias))) {
        allJdMap.set(entry.canonical, entry);
        if (isPref && !isReq) {
          preferredSet.add(entry.canonical);
        } else {
          requiredSet.add(entry.canonical);
        }
      }
    }
  }

  // Include user-added manual keywords as required
  for (const custom of customRequired) {
    const trimmed = (custom || '').trim();
    if (!trimmed || removedSet.has(trimmed.toLowerCase())) continue;
    requiredSet.add(trimmed);
    if (!allJdMap.has(trimmed)) {
      allJdMap.set(trimmed, {
        canonical: trimmed,
        category: 'Custom Target Keyword',
        aliases: [trimmed.toLowerCase()],
        related: [],
      });
    }
  }

  // Ensure a keyword isn't in both sets (required wins)
  for (const req of requiredSet) {
    preferredSet.delete(req);
  }

  const matchedKeywords = [];
  const missingKeywords = [];
  const importantMissingKeywords = [];
  const partiallyMatchedKeywords = [];

  let totalWeight = 0;
  let earnedWeight = 0;

  for (const [canonical, entry] of allJdMap.entries()) {
    const isRequired = requiredSet.has(canonical);
    const weight = isRequired ? 2 : 1;
    totalWeight += weight;

    const exactMatch =
      resumeExtracted.canonicalSet.has(canonical) ||
      entry.aliases.some((alias) => containsTerm(resumeNormalized, alias));

    if (exactMatch) {
      earnedWeight += weight;
      matchedKeywords.push({
        keyword: canonical,
        category: entry.category,
        importance: isRequired ? 'required' : 'preferred',
      });
    } else {
      // Check related terms in resume (partial credit 0.4x)
      const relatedPresent = (entry.related || []).filter((rel) =>
        resumeExtracted.canonicalSet.has(rel)
      );
      if (relatedPresent.length > 0) {
        earnedWeight += weight * 0.4;
        partiallyMatchedKeywords.push({
          keyword: canonical,
          category: entry.category,
          importance: isRequired ? 'required' : 'preferred',
          matchedRelated: relatedPresent,
        });
      } else {
        missingKeywords.push({
          keyword: canonical,
          category: entry.category,
          importance: isRequired ? 'required' : 'preferred',
        });
        if (isRequired) {
          importantMissingKeywords.push(canonical);
        }
      }
    }
  }

  const matchPercentage =
    totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;

  return {
    hasJobDescription: true,
    matchPercentage,
    requiredKeywords: Array.from(requiredSet),
    preferredKeywords: Array.from(preferredSet),
    matchedKeywords,
    missingKeywords,
    importantMissingKeywords,
    partiallyMatchedKeywords,
    allExtractedKeywords: Array.from(allJdMap.keys()),
  };
}
