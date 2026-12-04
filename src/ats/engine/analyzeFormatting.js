import { SEVERITY } from '../config/scoringRules.js';
import { detectDateFormats, stripHtml } from '../utils/normalizeText.js';

const STANDARD_ATS_FONTS = [
  'inter', 'general sans', 'plus jakarta sans', 'arial', 'calibri',
  'georgia', 'helvetica', 'roboto', 'open sans', 'lato', 'garamond',
  'times new roman', 'sans-serif', 'serif',
];

const UNUSUAL_BULLET_REGEX = /[★☆✓✔✦✧➤➢➣❖◆◇■□▪]/g;

/**
 * ATS Formatting Compatibility Analyzer (Max 15 points)
 * Inspects both template metadata AND the live rendered export DOM when available.
 * Clearly distinguishes verified DOM checks from unverified binary PDF checks.
 */
export function analyzeFormatting({ template = {}, sections = [], previewElement = null }) {
  const maxPoints = 15;
  let earned = 15;
  const issues = [];
  const deductions = [];

  const layout = template?.layout || 'single-column';
  const headingFont = (template?.headingFont || '').toLowerCase();
  const bodyFont = (template?.bodyFont || '').toLowerCase();

  // 1. Multi-column layout risk check (up to -3 pts)
  const isMultiColumn = ['two-column', 'sidebar-left', 'sidebar-right'].includes(layout);
  if (isMultiColumn) {
    earned -= 2;
    deductions.push({
      points: 2,
      reason: `Multi-column layout ("${layout.replace('-', ' ')}") can alter reading order in older ATS parsers`,
    });
    issues.push({
      id: 'format-multi-column',
      title: `Multi-column template layout ("${layout.replace('-', ' ')}")`,
      explanation: 'Two-column and sidebar layouts look clean visually, but legacy ATS parsers sometimes read across columns horizontally.',
      section: 'Formatting & Layout',
      targetSectionId: 'template-picker',
      severity: SEVERITY.SUGGESTION,
      whyItMatters: 'Single-column layouts guarantee strict top-to-bottom text extraction order in every ATS.',
      solution: 'Consider switching to a single-column template for maximum legacy ATS compatibility.',
      autoFixable: false,
    });
  }

  // 2. Font check (up to -2 pts)
  const isFontStandard =
    (!headingFont || STANDARD_ATS_FONTS.some((f) => headingFont.includes(f))) &&
    (!bodyFont || STANDARD_ATS_FONTS.some((f) => bodyFont.includes(f)));

  if (!isFontStandard) {
    earned -= 2;
    deductions.push({ points: 2, reason: 'Non-standard decorative font family detected' });
    issues.push({
      id: 'format-nonstandard-font',
      title: 'Non-standard font family',
      explanation: `Template uses "${template.headingFont || template.bodyFont}", which may map inconsistently in some parsers.`,
      section: 'Formatting & Layout',
      targetSectionId: 'template-picker',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Standard sans-serif or serif fonts preserve character encoding during PDF text extraction.',
      solution: 'Use a clean standard font such as Inter, Plus Jakarta Sans, General Sans, or Georgia.',
      autoFixable: false,
    });
  }

  // 3. Date format consistency across all sections (up to -2 pts)
  const allDates = [];
  for (const section of sections || []) {
    for (const entry of section.entries || []) {
      if (entry.data?.startDate) allDates.push(entry.data.startDate);
      if (entry.data?.endDate) allDates.push(entry.data.endDate);
      if (entry.data?.issueDate) allDates.push(entry.data.issueDate);
      if (entry.data?.date) allDates.push(entry.data.date);
    }
  }
  const detectedDateFormats = detectDateFormats(allDates);
  if (detectedDateFormats.length > 1) {
    earned -= 2;
    deductions.push({
      points: 2,
      reason: `Inconsistent date formats mixed (${detectedDateFormats.join(', ')})`,
    });
    issues.push({
      id: 'format-inconsistent-dates',
      title: 'Inconsistent date formatting',
      explanation: `Multiple date styles detected: ${detectedDateFormats.join(', ')}.`,
      section: 'Experience & Education',
      targetSectionId: 'content-editor',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Consistent date patterns help ATS calculate total years of experience accurately.',
      solution: 'Standardize all dates to one format (e.g., "MMM YYYY" or "MM/YYYY").',
      autoFixable: false,
    });
  }

  // 4. Unusual bullet characters inside text (up to -1.5 pts)
  let unusualBulletCount = 0;
  for (const section of sections || []) {
    for (const entry of section.entries || []) {
      const text = stripHtml(entry.data?.description || '');
      const matches = text.match(UNUSUAL_BULLET_REGEX);
      if (matches) unusualBulletCount += matches.length;
    }
  }
  if (unusualBulletCount > 0) {
    earned -= 1.5;
    deductions.push({ points: 1.5, reason: 'Decorative bullet glyphs detected in text' });
    issues.push({
      id: 'format-unusual-bullets',
      title: 'Replace decorative bullet symbols',
      explanation: `Detected ${unusualBulletCount} decorative symbol(s) inside descriptions.`,
      section: 'Formatting & Layout',
      targetSectionId: 'content-editor',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Non-standard Unicode symbols can turn into garbled characters during PDF extraction.',
      solution: 'Use standard round bullets or HTML unordered lists.',
      autoFixable: false,
    });
  }

  // 5. Inspect actual rendered Export DOM (.print-resume-root) when available
  let domInspection = {
    verified: false,
    tableCount: 0,
    svgCount: 0,
    imageCount: 0,
    multiColumnGridCount: 0,
    pdfBinaryVerification: {
      status: 'unverified',
      reason: 'Export uses browser Print-to-PDF; raw PDF binary stream extraction is not performed client-side.',
    },
  };

  if (previewElement && typeof previewElement.querySelectorAll === 'function') {
    const tables = previewElement.querySelectorAll('table').length;
    const svgs = previewElement.querySelectorAll('svg').length;
    const images = previewElement.querySelectorAll('img').length;
    const multiGrids = previewElement.querySelectorAll('.grid-cols-12, .grid-cols-2').length;

    domInspection = {
      ...domInspection,
      verified: true,
      tableCount: tables,
      svgCount: svgs,
      imageCount: images,
      multiColumnGridCount: multiGrids,
    };

    if (tables > 0) {
      earned -= 3;
      deductions.push({ points: 3, reason: `${tables} HTML table(s) detected in export layout` });
      issues.push({
        id: 'format-tables-detected',
        title: 'HTML tables detected in resume export',
        explanation: `Found ${tables} <table> element(s) in the rendered export document.`,
        section: 'Formatting & Layout',
        targetSectionId: 'template-picker',
        severity: SEVERITY.CRITICAL,
        whyItMatters: 'Complex tables often scramble reading order in ATS parsers.',
        solution: 'Use a clean CSS layout without HTML tables.',
        autoFixable: false,
      });
    }

    if (svgs > 15) {
      earned -= 1;
      deductions.push({ points: 1, reason: `High icon count (${svgs} SVG icons) in export DOM` });
      issues.push({
        id: 'format-excessive-icons',
        title: 'Minimize decorative icons in export',
        explanation: `The rendered resume contains ${svgs} inline SVG icons.`,
        section: 'Formatting & Layout',
        targetSectionId: 'template-picker',
        severity: SEVERITY.SUGGESTION,
        whyItMatters: 'Minimal decorative graphics keep the exported PDF lightweight and parser-clean.',
        solution: 'Keep icons strictly to contact items and avoid decorative badges.',
        autoFixable: false,
      });
    }
  }

  return {
    id: 'formatting',
    earnedPoints: Math.max(0, Math.min(maxPoints, Math.round(earned * 10) / 10)),
    maxPoints,
    deductions,
    issues,
    checks: {
      layoutType: layout,
      isSingleColumn: !isMultiColumn,
      isFontStandard,
      dateFormats: detectedDateFormats,
      unusualBulletCount,
      domInspection,
    },
  };
}
