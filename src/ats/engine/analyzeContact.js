import { SEVERITY } from '../config/scoringRules.js';
import {
  isPlaceholderText,
  isValidEmail,
  isValidPhone,
  isValidUrl,
  isValidLinkedInUrl,
  isValidGitHubUrl,
} from '../utils/validators.js';

/**
 * Contact Information Analyzer (Max 10 points)
 * Validates name, email, international phone, location, LinkedIn, GitHub, and portfolio URLs.
 */
export function analyzeContact(personalInfo = {}) {
  const maxPoints = 10;
  let earned = 0;
  const issues = [];
  const deductions = [];

  const name = (personalInfo?.name || '').trim();
  const email = (personalInfo?.email || '').trim();
  const phone = (personalInfo?.phone || '').trim();
  const location = (personalInfo?.address || personalInfo?.location || '').trim();
  const linkedin = (personalInfo?.linkedin || '').trim();
  const github = (personalInfo?.github || '').trim();
  const website = (personalInfo?.website || personalInfo?.portfolio || '').trim();

  // 1. Full Name (2 pts)
  if (!name) {
    deductions.push({ points: 2, reason: 'Full name is missing' });
    issues.push({
      id: 'contact-missing-name',
      title: 'Missing full name',
      explanation: 'No candidate name was detected in the personal details header.',
      section: 'Contact Information',
      targetSectionId: 'personal-info',
      severity: SEVERITY.CRITICAL,
      whyItMatters: 'ATS systems index your profile by your full name; without it, recruiters cannot identify your application.',
      solution: 'Enter your full first and last name in the header.',
      autoFixable: false,
    });
  } else if (isPlaceholderText(name) || name.split(/\s+/).length < 2) {
    const isPh = isPlaceholderText(name);
    earned += isPh ? 0 : 1;
    deductions.push({
      points: isPh ? 2 : 1,
      reason: isPh ? 'Name appears to be placeholder text' : 'Only a single name word detected',
    });
    issues.push({
      id: 'contact-invalid-name',
      title: isPh ? 'Placeholder name detected' : 'Include both first and last name',
      explanation: isPh
        ? `"${name}" looks like placeholder text rather than your real name.`
        : `"${name}" contains only one word.`,
      section: 'Contact Information',
      targetSectionId: 'personal-info',
      severity: isPh ? SEVERITY.CRITICAL : SEVERITY.WARNING,
      whyItMatters: 'Applicant tracking systems parse first and last name separately.',
      solution: 'Use your real full name (First Last).',
      autoFixable: false,
    });
  } else {
    earned += 2;
  }

  // 2. Email Address (3 pts)
  if (!email) {
    deductions.push({ points: 3, reason: 'Email address is missing' });
    issues.push({
      id: 'contact-missing-email',
      title: 'Missing email address',
      explanation: 'No email address is present in your contact details.',
      section: 'Contact Information',
      targetSectionId: 'personal-info',
      severity: SEVERITY.CRITICAL,
      whyItMatters: 'Email is the primary contact channel recruiters and automated systems use to reach you.',
      solution: 'Add a professional email address (e.g., firstname.lastname@domain.com).',
      autoFixable: false,
    });
  } else if (isPlaceholderText(email) || !isValidEmail(email)) {
    deductions.push({ points: 3, reason: 'Email address is invalid or placeholder text' });
    issues.push({
      id: 'contact-invalid-email',
      title: 'Invalid or placeholder email address',
      explanation: `"${email}" does not look like a valid, real email address.`,
      section: 'Contact Information',
      targetSectionId: 'personal-info',
      severity: SEVERITY.CRITICAL,
      whyItMatters: 'An invalid or placeholder email prevents recruiters from contacting you and can fail parser validation.',
      solution: 'Replace with a valid personal email address.',
      autoFixable: false,
    });
  } else {
    earned += 3;
  }

  // 3. Phone Number (2 pts)
  if (!phone) {
    deductions.push({ points: 2, reason: 'Phone number is missing' });
    issues.push({
      id: 'contact-missing-phone',
      title: 'Missing phone number',
      explanation: 'No phone number is listed in your contact details.',
      section: 'Contact Information',
      targetSectionId: 'personal-info',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Recruiters frequently call candidates for initial screening.',
      solution: 'Add an active phone number with country or area code.',
      autoFixable: false,
    });
  } else if (isPlaceholderText(phone) || !isValidPhone(phone)) {
    deductions.push({ points: 2, reason: 'Phone number format is invalid or placeholder text' });
    issues.push({
      id: 'contact-invalid-phone',
      title: 'Invalid phone number format',
      explanation: `"${phone}" does not appear to be a valid phone number (expected 7–15 digits).`,
      section: 'Contact Information',
      targetSectionId: 'personal-info',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Malformed numbers can break automated contact extraction.',
      solution: 'Use a standard international or local format such as +1 415 555 0192 or +91 98765 43210.',
      autoFixable: false,
    });
  } else {
    earned += 2;
  }

  // 4. Location (1.5 pts)
  if (!location) {
    deductions.push({ points: 1.5, reason: 'Location (City, State/Country) is missing' });
    issues.push({
      id: 'contact-missing-location',
      title: 'Missing location',
      explanation: 'No city or region is specified.',
      section: 'Contact Information',
      targetSectionId: 'personal-info',
      severity: SEVERITY.SUGGESTION,
      whyItMatters: 'Many ATS filters match candidates by city, state, or time zone.',
      solution: 'Add your City and State/Country (full street address is not needed).',
      autoFixable: false,
    });
  } else if (isPlaceholderText(location)) {
    deductions.push({ points: 1.5, reason: 'Location contains placeholder text' });
    issues.push({
      id: 'contact-placeholder-location',
      title: 'Placeholder location detected',
      explanation: `"${location}" appears to be placeholder text.`,
      section: 'Contact Information',
      targetSectionId: 'personal-info',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Placeholder text reduces credibility and confuses location filters.',
      solution: 'Replace with your actual city and state/country.',
      autoFixable: false,
    });
  } else {
    earned += 1.5;
  }

  // 5. Professional Links: LinkedIn / GitHub / Portfolio (1.5 pts)
  const hasAnyLink = Boolean(linkedin || github || website);
  if (!hasAnyLink) {
    deductions.push({ points: 1.5, reason: 'No LinkedIn, GitHub, or portfolio link provided' });
    issues.push({
      id: 'contact-missing-links',
      title: 'Add a LinkedIn or portfolio link',
      explanation: 'No LinkedIn, GitHub, or personal website URL was found.',
      section: 'Contact Information',
      targetSectionId: 'personal-info',
      severity: SEVERITY.SUGGESTION,
      whyItMatters: 'Hiring managers often verify work history and projects via LinkedIn or GitHub.',
      solution: 'Add at least your LinkedIn profile URL (and GitHub/portfolio if applicable).',
      autoFixable: false,
    });
  } else {
    let linkIssues = 0;
    if (linkedin && (isPlaceholderText(linkedin) || !isValidLinkedInUrl(linkedin))) {
      linkIssues++;
      issues.push({
        id: 'contact-invalid-linkedin',
        title: 'Invalid LinkedIn URL',
        explanation: `"${linkedin}" does not look like a valid LinkedIn profile URL (e.g., linkedin.com/in/yourname).`,
        section: 'Contact Information',
        targetSectionId: 'personal-info',
        severity: SEVERITY.WARNING,
        whyItMatters: 'Broken profile URLs prevent recruiters from viewing your full profile.',
        solution: 'Use the format https://linkedin.com/in/your-handle.',
        autoFixable: false,
      });
    }
    if (github && (isPlaceholderText(github) || !isValidGitHubUrl(github))) {
      linkIssues++;
      issues.push({
        id: 'contact-invalid-github',
        title: 'Invalid GitHub URL',
        explanation: `"${github}" does not look like a valid GitHub profile URL (e.g., github.com/username).`,
        section: 'Contact Information',
        targetSectionId: 'personal-info',
        severity: SEVERITY.WARNING,
        whyItMatters: 'Technical recruiters rely on working GitHub links to inspect code samples.',
        solution: 'Use the format https://github.com/username.',
        autoFixable: false,
      });
    }
    if (website && (isPlaceholderText(website) || !isValidUrl(website))) {
      linkIssues++;
      issues.push({
        id: 'contact-invalid-website',
        title: 'Invalid portfolio or website URL',
        explanation: `"${website}" is not a valid web URL.`,
        section: 'Contact Information',
        targetSectionId: 'personal-info',
        severity: SEVERITY.WARNING,
        whyItMatters: 'Malformed URLs may not be clickable in exported PDFs.',
        solution: 'Include a valid domain such as https://yourportfolio.com.',
        autoFixable: false,
      });
    }

    if (linkIssues === 0) {
      earned += 1.5;
    } else {
      earned += 0.5;
      deductions.push({ points: 1, reason: 'One or more profile URLs are invalid' });
    }
  }

  return {
    id: 'contact',
    earnedPoints: Math.min(maxPoints, Math.round(earned * 10) / 10),
    maxPoints,
    deductions,
    issues,
    details: {
      hasName: Boolean(name && !isPlaceholderText(name)),
      hasValidEmail: Boolean(email && isValidEmail(email) && !isPlaceholderText(email)),
      hasValidPhone: Boolean(phone && isValidPhone(phone) && !isPlaceholderText(phone)),
      hasLocation: Boolean(location && !isPlaceholderText(location)),
      hasValidLinks: hasAnyLink && !issues.some((i) => i.id.startsWith('contact-invalid-')),
    },
  };
}
