/**
 * Text normalization and parsing utilities for local ATS analysis.
 * All operations run purely in-memory with zero DOM side effects.
 */

export function stripHtml(input) {
  if (!input || typeof input !== 'string') return '';
  return input
    .replace(/<li[^>]*>/gi, '\n• ')
    .replace(/<\/li>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim();
}

export function normalizeText(text) {
  if (!text || typeof text !== 'string') return '';
  return stripHtml(text)
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractBulletLines(htmlOrText) {
  if (!htmlOrText || typeof htmlOrText !== 'string') return [];
  const plain = stripHtml(htmlOrText);
  return plain
    .split(/\n+/)
    .map((line) => line.replace(/^[•\-*▪▸◦●]\s*/, '').trim())
    .filter((line) => line.length > 0);
}

export function countWords(text) {
  const clean = stripHtml(text);
  if (!clean) return 0;
  return clean.split(/\s+/).filter(Boolean).length;
}

export function splitSentences(text) {
  const clean = stripHtml(text);
  if (!clean) return [];
  return clean
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'your', 'have',
  'will', 'are', 'was', 'were', 'been', 'being', 'has', 'had', 'not', 'but',
  'can', 'could', 'would', 'should', 'all', 'any', 'our', 'out', 'use', 'using',
  'used', 'over', 'more', 'than', 'also', 'such', 'well', 'work', 'working',
  'team', 'teams', 'across', 'including', 'within', 'through', 'during', 'about',
]);

export function findRepeatedWords(text, minCount = 4) {
  const normalized = normalizeText(text);
  if (!normalized) return [];
  const tokens = normalized.match(/[a-z][a-z0-9+#.-]{3,}/g) || [];
  const counts = new Map();
  for (const token of tokens) {
    if (STOP_WORDS.has(token)) continue;
    counts.set(token, (counts.get(token) || 0) + 1);
  }
  return Array.from(counts.entries())
    .filter(([, count]) => count >= minCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([word, count]) => ({ word, count }));
}

export function detectDateFormats(dateValues) {
  const formats = new Set();
  for (const raw of dateValues) {
    if (!raw || typeof raw !== 'string') continue;
    const val = raw.trim();
    if (!val || /^present$/i.test(val) || /^current$/i.test(val) || /^now$/i.test(val)) {
      continue;
    }
    if (/^\d{4}-\d{2}$/.test(val)) formats.add('YYYY-MM');
    else if (/^\d{2}\/\d{4}$/.test(val)) formats.add('MM/YYYY');
    else if (/^[A-Za-z]{3,9}\s+\d{4}$/.test(val)) formats.add('Month YYYY');
    else if (/^\d{4}$/.test(val)) formats.add('YYYY');
    else formats.add('Other');
  }
  return Array.from(formats);
}

