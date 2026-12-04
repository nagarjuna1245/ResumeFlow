import { SEVERITY } from '../config/scoringRules.js';
import {
  countWords,
  splitSentences,
  findRepeatedWords,
  extractBulletLines,
  stripHtml,
} from '../utils/normalizeText.js';

/**
 * Content Quality & Readability Analyzer (Max 10 points)
 * Analyzes word count, character count, bullet count, sentence length, repetition, and experience-based length guidance.
 */
export function analyzeReadability({
  fullText = '',
  sections = [],
  summaryEntries = [],
  experienceCount = 0,
}) {
  const maxPoints = 10;
  let earned = 0;
  const issues = [];
  const deductions = [];

  const cleanText = stripHtml(fullText);
  const wordCount = countWords(cleanText);
  const charCount = cleanText.length;
  const sentences = splitSentences(cleanText);
  const avgSentenceLength =
    sentences.length > 0 ? Math.round(wordCount / sentences.length) : 0;

  let totalBullets = 0;
  for (const section of sections || []) {
    for (const entry of section.entries || []) {
      if (entry.data?.description) {
        totalBullets += extractBulletLines(entry.data.description).length;
      }
    }
  }

  const repeatedWords = findRepeatedWords(cleanText, 5);
  const nonEmptySummary = (summaryEntries || []).some(
    (e) => !e.isHidden && stripHtml(e.content || '').trim().length > 0
  );
  const activeSectionCount =
    (nonEmptySummary ? 1 : 0) +
    (sections || []).filter((s) => (s.entries || []).length > 0).length;

  // Experience-appropriate length guidance (never imposes a rigid 1-page mandate)
  const expectedMinWords = experienceCount >= 4 ? 260 : 160;
  const expectedMaxWords = experienceCount >= 4 ? 1100 : 750;

  // 1. Word count / content substance (4 pts)
  if (wordCount === 0) {
    deductions.push({ points: 4, reason: 'Resume has no readable text content' });
  } else if (wordCount < expectedMinWords) {
    earned += 2;
    deductions.push({
      points: 2,
      reason: `Word count (${wordCount}) is below recommended range (${expectedMinWords}–${expectedMaxWords} words)`,
    });
    issues.push({
      id: 'readability-too-short',
      title: 'Resume content is too brief',
      explanation: `Currently ${wordCount} words. For ${experienceCount >= 4 ? 'experienced' : 'early/mid-career'} profiles, ${expectedMinWords}–${expectedMaxWords} words typically gives ATS enough context.`,
      section: 'Overall Readability',
      targetSectionId: 'content-editor',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Very short resumes often lack sufficient skills and concrete accomplishment details.',
      solution: 'Expand your experience or project bullet points with clear responsibilities and tools used.',
      autoFixable: false,
    });
  } else if (wordCount > expectedMaxWords) {
    earned += 2.5;
    deductions.push({
      points: 1.5,
      reason: `Word count (${wordCount}) is lengthy; tightening verbose bullets improves scan speed`,
    });
    issues.push({
      id: 'readability-too-long',
      title: 'Resume may be overly verbose',
      explanation: `Your resume is ${wordCount} words. Concise phrasing helps both recruiters and parsers focus on core impact.`,
      section: 'Overall Readability',
      targetSectionId: 'content-editor',
      severity: SEVERITY.SUGGESTION,
      whyItMatters: 'Senior resumes can span 2 pages when justified, but bloated phrasing dilutes key keywords.',
      solution: 'Trim filler words and keep each bullet point to 1–2 crisp lines.',
      autoFixable: false,
    });
  } else {
    earned += 4;
  }

  // 2. Sentence length & clarity (3 pts)
  if (wordCount > 0 && avgSentenceLength <= 24) {
    earned += 3;
  } else if (wordCount > 0) {
    earned += 1.5;
    deductions.push({
      points: 1.5,
      reason: `Average sentence/bullet length is high (${avgSentenceLength} words)`,
    });
    issues.push({
      id: 'readability-long-sentences',
      title: 'Break up long sentences',
      explanation: `Average sentence length is ${avgSentenceLength} words (ideal is under 22 words).`,
      section: 'Overall Readability',
      targetSectionId: 'content-editor',
      severity: SEVERITY.SUGGESTION,
      whyItMatters: 'Short, punchy statements are much easier for hiring managers to scan quickly.',
      solution: 'Split multi-clause sentences into separate, focused bullet points.',
      autoFixable: false,
    });
  }

  // 3. Low word repetition (3 pts)
  if (wordCount > 0 && repeatedWords.length === 0) {
    earned += 3;
  } else if (wordCount > 0) {
    const penalty = Math.min(2, repeatedWords.length * 0.6);
    earned += Math.max(0, 3 - penalty);
    deductions.push({
      points: Math.round(penalty * 10) / 10,
      reason: `Repeated words found (${repeatedWords.map((r) => `${r.word} ×${r.count}`).slice(0, 3).join(', ')})`,
    });
    issues.push({
      id: 'readability-repeated-words',
      title: 'Vary repetitive wording',
      explanation: `Repeated terms detected: ${repeatedWords.map((r) => `"${r.word}" (${r.count}×)`).slice(0, 4).join(', ')}.`,
      section: 'Overall Readability',
      targetSectionId: 'content-editor',
      severity: SEVERITY.SUGGESTION,
      whyItMatters: 'Repeating the exact same verb or noun across bullets makes descriptions feel monotonous.',
      solution: 'Use varied, accurate action verbs across different experience entries.',
      autoFixable: false,
    });
  }

  return {
    id: 'readability',
    earnedPoints: Math.min(maxPoints, Math.round(earned * 10) / 10),
    maxPoints,
    deductions,
    issues,
    metrics: {
      wordCount,
      charCount,
      sectionCount: activeSectionCount,
      bulletCount: totalBullets,
      avgSentenceLength,
      repeatedWords,
      lengthGuidance:
        experienceCount >= 4
          ? 'Experienced profile: 1–2 pages (260–1,100 words) depending on career depth.'
          : 'Early/mid-career profile: 1 concise page (160–750 words) is usually ideal.',
    },
  };
}
