/**
 * Centralized ATS scoring configuration (100 total points).
 */

export const SCORING_WEIGHTS = {
  sections: {
    id: 'sections',
    label: 'Resume Structure & Sections',
    maxPoints: 20,
    description: 'Standard sections, completeness, and experience-appropriate organization.',
  },
  contact: {
    id: 'contact',
    label: 'Contact Information',
    maxPoints: 10,
    description: 'Valid email, international phone, location, and professional profile links.',
  },
  skills: {
    id: 'skills',
    label: 'Skills & Keyword Optimization',
    maxPoints: 25,
    description: 'Recognized technical/soft skills and job description keyword alignment.',
  },
  experience: {
    id: 'experience',
    label: 'Experience & Project Quality',
    maxPoints: 20,
    description: 'Action verbs, concrete responsibilities, technologies, and measurable impact.',
  },
  formatting: {
    id: 'formatting',
    label: 'ATS Formatting Compatibility',
    maxPoints: 15,
    description: 'Parser-safe layout, fonts, date consistency, and export DOM structure.',
  },
  readability: {
    id: 'readability',
    label: 'Content Quality & Readability',
    maxPoints: 10,
    description: 'Word count, concise bullets, sentence clarity, and low repetition.',
  },
};

export const SCORE_BANDS = [
  {
    min: 90,
    max: 100,
    label: 'Excellent',
    color: '#15803D',
    bgClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    summary: 'Strong ATS compatibility, clear structure, and high keyword coverage.',
  },
  {
    min: 80,
    max: 89,
    label: 'Very Good',
    color: '#0F766E',
    bgClass: 'bg-teal-50 text-teal-700 border-teal-200',
    summary: 'Well-structured resume with minor optimization opportunities.',
  },
  {
    min: 70,
    max: 79,
    label: 'Good',
    color: '#D97706',
    bgClass: 'bg-amber-50 text-amber-700 border-amber-200',
    summary: 'Solid foundation; addressing flagged warnings will improve parsing and clarity.',
  },
  {
    min: 50,
    max: 69,
    label: 'Needs Improvement',
    color: '#EA580C',
    bgClass: 'bg-orange-50 text-orange-700 border-orange-200',
    summary: 'Several important sections, keywords, or formatting details need attention.',
  },
  {
    min: 0,
    max: 49,
    label: 'Poor',
    color: '#E11D48',
    bgClass: 'bg-rose-50 text-rose-700 border-rose-200',
    summary: 'Critical information or core sections are missing for reliable ATS parsing.',
  },
];

export function getScoreBand(score) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  return (
    SCORE_BANDS.find((band) => clamped >= band.min && clamped <= band.max) ||
    SCORE_BANDS[SCORE_BANDS.length - 1]
  );
}

export const SEVERITY = {
  CRITICAL: 'CRITICAL',
  WARNING: 'WARNING',
  SUGGESTION: 'SUGGESTION',
};

