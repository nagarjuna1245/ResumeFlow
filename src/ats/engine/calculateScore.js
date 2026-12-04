import { SCORING_WEIGHTS, getScoreBand, SEVERITY } from '../config/scoringRules.js';

/**
 * Aggregates all 6 scoring categories (100 points total) and deduplicates issues.
 */
export function calculateScore({
  sectionsResult,
  contactResult,
  skillsResult,
  contentResult,
  formattingResult,
  readabilityResult,
}) {
  const categories = [
    {
      ...SCORING_WEIGHTS.sections,
      earnedPoints: sectionsResult.earnedPoints,
      deductions: sectionsResult.deductions,
    },
    {
      ...SCORING_WEIGHTS.contact,
      earnedPoints: contactResult.earnedPoints,
      deductions: contactResult.deductions,
    },
    {
      ...SCORING_WEIGHTS.skills,
      earnedPoints: skillsResult.earnedPoints,
      deductions: skillsResult.deductions,
    },
    {
      ...SCORING_WEIGHTS.experience,
      earnedPoints: contentResult.earnedPoints,
      deductions: contentResult.deductions,
    },
    {
      ...SCORING_WEIGHTS.formatting,
      earnedPoints: formattingResult.earnedPoints,
      deductions: formattingResult.deductions,
    },
    {
      ...SCORING_WEIGHTS.readability,
      earnedPoints: readabilityResult.earnedPoints,
      deductions: readabilityResult.deductions,
    },
  ];

  const totalEarned = categories.reduce((sum, c) => sum + c.earnedPoints, 0);
  const overallScore = Math.max(0, Math.min(100, Math.round(totalEarned)));
  const band = getScoreBand(overallScore);

  // Combine and deduplicate issues by unique id
  const rawIssues = [
    ...contactResult.issues,
    ...sectionsResult.issues,
    ...skillsResult.issues,
    ...contentResult.issues,
    ...formattingResult.issues,
    ...readabilityResult.issues,
  ];

  const seenIds = new Set();
  const dedupedIssues = [];
  for (const issue of rawIssues) {
    if (!seenIds.has(issue.id)) {
      seenIds.add(issue.id);
      dedupedIssues.push(issue);
    }
  }

  const severityOrder = {
    [SEVERITY.CRITICAL]: 0,
    [SEVERITY.WARNING]: 1,
    [SEVERITY.SUGGESTION]: 2,
  };

  dedupedIssues.sort(
    (a, b) => (severityOrder[a.severity] ?? 3) - (severityOrder[b.severity] ?? 3)
  );

  return {
    overallScore,
    band,
    categories,
    issues: dedupedIssues,
    issueCounts: {
      critical: dedupedIssues.filter((i) => i.severity === SEVERITY.CRITICAL).length,
      warning: dedupedIssues.filter((i) => i.severity === SEVERITY.WARNING).length,
      suggestion: dedupedIssues.filter((i) => i.severity === SEVERITY.SUGGESTION).length,
    },
  };
}
