import { SEVERITY } from '../config/scoringRules.js';
import { stripHtml } from '../utils/normalizeText.js';
import { analyzeContact } from './analyzeContact.js';
import { analyzeSections } from './analyzeSections.js';
import { extractKeywordsFromText } from './extractKeywords.js';
import { matchJobDescription } from './matchJobDescription.js';
import { analyzeContent } from './analyzeContent.js';
import { analyzeFormatting } from './analyzeFormatting.js';
import { analyzeReadability } from './analyzeReadability.js';
import { calculateScore } from './calculateScore.js';

/**
 * Builds a single searchable plain-text representation of the entire resume
 * from live builder state.
 */
export function buildResumePlainText(personalInfo = {}, summaryEntries = [], sections = []) {
  const parts = [];
  if (personalInfo?.name) parts.push(personalInfo.name);
  if (personalInfo?.professionalTitle) parts.push(personalInfo.professionalTitle);

  for (const s of summaryEntries || []) {
    if (!s.isHidden && s.content) {
      parts.push(stripHtml(s.content));
    }
  }

  for (const sec of sections || []) {
    if (sec.label) parts.push(sec.label);
    for (const entry of sec.entries || []) {
      if (!entry?.data) continue;
      for (const val of Object.values(entry.data)) {
        if (typeof val === 'string' && val.trim()) {
          parts.push(stripHtml(val));
        }
      }
    }
  }

  return parts.join('\n').trim();
}

/**
 * Evaluates Skills & Keyword Optimization (Max 25 points)
 * Supports Mode A (General) and Mode B (Job Description Matching).
 */
function scoreSkillsAndKeywords(extracted, jdMatch, sectionsResult) {
  const maxPoints = 25;
  const issues = [];
  const deductions = [];

  const uniqueCount = extracted.found.length;
  const hasDedicatedSkills = sectionsResult.presentSections.skills;

  let earned = 0;

  if (jdMatch.hasJobDescription && jdMatch.allExtractedKeywords.length > 0) {
    // Mode B active: 10 pts from general skill breadth + 15 pts from JD match %
    const breadthPts = Math.min(10, uniqueCount * 1.25);
    const jdPts = (jdMatch.matchPercentage / 100) * 15;
    earned = breadthPts + jdPts;

    if (breadthPts < 10) {
      deductions.push({
        points: Math.round((10 - breadthPts) * 10) / 10,
        reason: `Only ${uniqueCount} recognized skill/technology keywords found across resume`,
      });
    }
    if (jdPts < 15) {
      deductions.push({
        points: Math.round((15 - jdPts) * 10) / 10,
        reason: `Job description keyword match is ${jdMatch.matchPercentage}% (${jdMatch.missingKeywords.length} missing keyword(s))`,
      });
    }

    if (jdMatch.importantMissingKeywords.length > 0) {
      issues.push({
        id: 'keywords-jd-missing-required',
        title: `Missing ${jdMatch.importantMissingKeywords.length} required job keyword(s)`,
        explanation: `Target job description emphasizes: ${jdMatch.importantMissingKeywords.slice(0, 6).join(', ')}.`,
        section: 'Skills & Experience',
        targetSectionId: 'section-skills',
        severity: SEVERITY.WARNING,
        whyItMatters: 'ATS ranking filters score resumes higher when required job keywords appear accurately in skills and experience.',
        solution: 'If you genuinely have experience with any of these, add them truthfully to your Skills and Experience sections.',
        autoFixable: false,
      });
    }
  } else {
    // Mode A (General Resume Analysis): 25 pts based on recognized unique skills + context
    const breadthPts = Math.min(18, uniqueCount * 2.25);
    const dedicatedPts = hasDedicatedSkills ? 7 : 0;
    earned = breadthPts + dedicatedPts;

    if (!hasDedicatedSkills) {
      deductions.push({
        points: 7,
        reason: 'No dedicated Skills section populated',
      });
    }
    if (breadthPts < 18) {
      deductions.push({
        points: Math.round((18 - breadthPts) * 10) / 10,
        reason: `Recognized ${uniqueCount} unique industry/technical skill(s); aim for 8+ relevant skills`,
      });
      issues.push({
        id: 'keywords-low-skill-density',
        title: 'Low recognized skill & keyword coverage',
        explanation: `Detected ${uniqueCount} unique recognized keyword(s) across your resume.`,
        section: 'Skills',
        targetSectionId: 'section-skills',
        severity: uniqueCount < 3 ? SEVERITY.CRITICAL : SEVERITY.WARNING,
        whyItMatters: 'Recruiters search ATS databases using specific tool, language, and methodology keywords.',
        solution: 'Include the exact tools, languages, frameworks, and methodologies you actually used.',
        autoFixable: false,
      });
    }
  }

  return {
    id: 'skills',
    earnedPoints: Math.min(maxPoints, Math.round(earned * 10) / 10),
    maxPoints,
    deductions,
    issues,
  };
}

/**
 * Master Real-Time ATS Resume Analyzer
 */
export function analyzeResume({
  personalInfo = {},
  summaryEntries = [],
  sections = [],
  template = {},
  jobDescription = '',
  customKeywords = [],
  removedKeywords = [],
  previewElement = null,
}) {
  const fullText = buildResumePlainText(personalInfo, summaryEntries, sections);

  const contactResult = analyzeContact(personalInfo);
  const sectionsResult = analyzeSections(summaryEntries, sections);
  const extractedKeywords = extractKeywordsFromText(fullText);
  const jdMatch = matchJobDescription({
    resumeText: fullText,
    jobDescription,
    customRequired: customKeywords,
    removedKeywords,
  });
  const skillsResult = scoreSkillsAndKeywords(extractedKeywords, jdMatch, sectionsResult);
  const contentResult = analyzeContent(sections);
  const formattingResult = analyzeFormatting({
    template,
    sections,
    previewElement,
  });
  const readabilityResult = analyzeReadability({
    fullText,
    sections,
    summaryEntries,
    experienceCount: sectionsResult.counts.experience,
  });

  const scoring = calculateScore({
    sectionsResult,
    contactResult,
    skillsResult,
    contentResult,
    formattingResult,
    readabilityResult,
  });

  return {
    ...scoring,
    keywords: {
      mode: jdMatch.hasJobDescription ? 'job-match' : 'general',
      extracted: extractedKeywords,
      jdMatch,
    },
    health: {
      ...readabilityResult.metrics,
      presentSections: sectionsResult.presentSections,
      sectionCounts: sectionsResult.counts,
      contentStats: contentResult.stats,
      formattingChecks: formattingResult.checks,
      contactDetails: contactResult.details,
    },
  };
}
