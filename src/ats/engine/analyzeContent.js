import { SEVERITY } from '../config/scoringRules.js';
import { STRONG_ACTION_VERBS, WEAK_PHRASE_PATTERNS } from '../config/actionVerbs.js';
import { extractBulletLines, countWords, stripHtml } from '../utils/normalizeText.js';
import { extractKeywordsFromText } from './extractKeywords.js';
import { classifySectionType } from './analyzeSections.js';

const METRIC_PATTERN = /(\d+%|\$\d+|\d+\+|\d+x\b|\b\d{2,}\b)/i;

/**
 * Experience & Project Quality Analyzer (Max 20 points)
 * Evaluates action verbs, measurable results, technology mentions, weak phrasing, and bullet quality.
 */
export function analyzeContent(sections = []) {
  const maxPoints = 20;
  const issues = [];
  const deductions = [];

  const targetEntries = [];
  for (const section of sections || []) {
    const canonical = classifySectionType(section);
    if (canonical === 'experience' || canonical === 'projects') {
      for (const entry of section.entries || []) {
        const title =
          entry.data?.position || entry.data?.title || entry.data?.company || 'Untitled Entry';
        const desc = entry.data?.description || '';
        if (entry.data?.company || entry.data?.position || entry.data?.title || stripHtml(desc)) {
          targetEntries.push({
            sectionType: canonical,
            sectionLabel: section.label || canonical,
            title,
            description: desc,
          });
        }
      }
    }
  }

  if (targetEntries.length === 0) {
    deductions.push({
      points: 20,
      reason: 'No experience or project descriptions available to evaluate',
    });
    return {
      id: 'experience',
      earnedPoints: 0,
      maxPoints,
      deductions,
      issues,
      stats: {
        entriesAnalyzed: 0,
        totalBullets: 0,
        actionVerbBullets: 0,
        quantifiedBullets: 0,
        weakPhraseCount: 0,
      },
    };
  }

  let totalBullets = 0;
  let actionVerbBullets = 0;
  let quantifiedBullets = 0;
  let techMentionEntries = 0;
  let emptyBulletEntries = 0;
  let shortDescEntries = 0;
  let longParagraphEntries = 0;
  const weakPhraseHits = [];

  for (const item of targetEntries) {
    const plain = stripHtml(item.description);
    const words = countWords(plain);
    const bullets = extractBulletLines(item.description);

    if (!plain || words === 0) {
      emptyBulletEntries++;
      continue;
    }

    if (words < 12) {
      shortDescEntries++;
      issues.push({
        id: `content-short-${item.title.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
        title: `Short description in "${item.title}"`,
        explanation: `This ${item.sectionType} entry has only ${words} word(s).`,
        section: item.sectionLabel,
        targetSectionId: 'content-editor',
        severity: SEVERITY.WARNING,
        whyItMatters: 'Short descriptions rarely contain enough context, action verbs, or keywords for ATS matching.',
        solution: 'Expand with 2–4 concrete bullet points detailing what you built, tools used, and outcomes.',
        autoFixable: false,
      });
    }

    if (bullets.length <= 1 && words > 75) {
      longParagraphEntries++;
      issues.push({
        id: `content-long-para-${item.title.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
        title: `Dense paragraph in "${item.title}"`,
        explanation: `Description has ${words} words without bullet separation.`,
        section: item.sectionLabel,
        targetSectionId: 'content-editor',
        severity: SEVERITY.SUGGESTION,
        whyItMatters: 'Recruiters scan resumes in seconds; long unbroken blocks hide key achievements.',
        solution: 'Break the paragraph into 3–5 concise bullet points starting with action verbs.',
        autoFixable: false,
      });
    }

    const techFound = extractKeywordsFromText(plain).found;
    if (techFound.length > 0) {
      techMentionEntries++;
    }

    for (const bullet of bullets) {
      totalBullets++;
      const firstWord = (bullet.split(/\s+/)[0] || '')
        .toLowerCase()
        .replace(/[^a-z]/g, '');
      if (STRONG_ACTION_VERBS.has(firstWord)) {
        actionVerbBullets++;
      }
      if (METRIC_PATTERN.test(bullet)) {
        quantifiedBullets++;
      }

      for (const wp of WEAK_PHRASE_PATTERNS) {
        if (wp.pattern.test(bullet)) {
          weakPhraseHits.push({
            entry: item.title,
            section: item.sectionLabel,
            phrase: wp.phrase,
            hint: wp.replacementHint,
            original: bullet,
          });
        }
      }
    }
  }

  let earned = 0;

  // 1. Completeness (6 pts)
  const completenessRatio =
    (targetEntries.length - emptyBulletEntries - shortDescEntries * 0.5) /
    targetEntries.length;
  const completenessPts = Math.max(0, Math.min(6, completenessRatio * 6));
  earned += completenessPts;
  if (completenessPts < 5.5) {
    deductions.push({
      points: Math.round((6 - completenessPts) * 10) / 10,
      reason: 'One or more experience/project entries have missing or overly brief descriptions',
    });
  }

  // 2. Action Verbs (5 pts)
  const actionRatio = totalBullets > 0 ? actionVerbBullets / totalBullets : 0;
  const actionPts = Math.min(5, actionRatio * 6.5);
  earned += actionPts;
  if (actionRatio < 0.5 && totalBullets > 0) {
    deductions.push({
      points: Math.round((5 - actionPts) * 10) / 10,
      reason: `Only ${actionVerbBullets} of ${totalBullets} bullet(s) begin with a strong action verb`,
    });
    issues.push({
      id: 'content-weak-action-verbs',
      title: 'Lead bullet points with strong action verbs',
      explanation: `${actionVerbBullets} out of ${totalBullets} bullet points start with a recognized action verb.`,
      section: 'Experience & Projects',
      targetSectionId: 'content-editor',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Action verbs ("Developed", "Architected", "Automated", "Led") clarify ownership and impact.',
      solution: 'Start each bullet with a specific past-tense (or present-tense for current roles) action verb.',
      autoFixable: false,
    });
  }

  // 3. Measurable Achievements (4 pts)
  const metricRatio = totalBullets > 0 ? quantifiedBullets / totalBullets : 0;
  const metricPts = Math.min(4, metricRatio * 8);
  earned += metricPts;
  if (quantifiedBullets === 0 && totalBullets > 0) {
    deductions.push({
      points: 4,
      reason: 'No measurable outcomes (numbers, percentages, or scale) found in bullets',
    });
    issues.push({
      id: 'content-no-metrics',
      title: 'Add measurable outcomes where truthful',
      explanation: 'No numbers, percentages, or scope indicators were detected in your experience or project bullets.',
      section: 'Experience & Projects',
      targetSectionId: 'content-editor',
      severity: SEVERITY.SUGGESTION,
      whyItMatters: 'Concrete scope (e.g., team size, latency reduction, dataset volume) differentiates impact.',
      solution: 'Where accurate for your real work, include team size, user count, time saved, or scale.',
      autoFixable: false,
    });
  }

  // 4. Technologies / Specific Responsibilities (3 pts)
  const techRatio = techMentionEntries / targetEntries.length;
  const techPts = Math.min(3, techRatio * 3.5);
  earned += techPts;
  if (techMentionEntries === 0) {
    deductions.push({
      points: 3,
      reason: 'Experience/project descriptions do not mention specific tools or technologies',
    });
    issues.push({
      id: 'content-missing-tools-in-bullets',
      title: 'Mention specific tools and technologies in descriptions',
      explanation: 'Your work and project bullets do not explicitly name tools, frameworks, or methods used.',
      section: 'Experience & Projects',
      targetSectionId: 'content-editor',
      severity: SEVERITY.WARNING,
      whyItMatters: 'ATS systems weight skills higher when they appear inside real experience/project context, not just a skills list.',
      solution: 'Name the actual languages, frameworks, or tools you used in each role or project.',
      autoFixable: false,
    });
  }

  // 5. Clarity / No Weak Phrases (2 pts)
  if (weakPhraseHits.length === 0 && longParagraphEntries === 0) {
    earned += 2;
  } else {
    const penalty = Math.min(2, weakPhraseHits.length * 0.75 + longParagraphEntries * 0.5);
    earned += Math.max(0, 2 - penalty);
    deductions.push({
      points: Math.round(penalty * 10) / 10,
      reason: `${weakPhraseHits.length} weak phrase(s) detected in descriptions`,
    });

    if (weakPhraseHits.length > 0) {
      const sample = weakPhraseHits[0];
      issues.push({
        id: 'content-weak-phrases',
        title: `Weak phrasing detected ("${sample.phrase}")`,
        explanation: `Found passive phrasing in "${sample.entry}": "${sample.original.slice(0, 90)}${sample.original.length > 90 ? '...' : ''}".`,
        section: sample.section,
        targetSectionId: 'content-editor',
        severity: SEVERITY.WARNING,
        whyItMatters: 'Generic phrases like "worked on" or "responsible for" obscure what you personally built.',
        solution: sample.hint,
        autoFixable: false,
      });
    }
  }

  return {
    id: 'experience',
    earnedPoints: Math.min(maxPoints, Math.round(earned * 10) / 10),
    maxPoints,
    deductions,
    issues,
    stats: {
      entriesAnalyzed: targetEntries.length,
      totalBullets,
      actionVerbBullets,
      quantifiedBullets,
      weakPhraseCount: weakPhraseHits.length,
    },
  };
}
