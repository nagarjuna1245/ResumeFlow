import { SEVERITY } from '../config/scoringRules.js';
import { stripHtml } from '../utils/normalizeText.js';

/**
 * Heading variation normalizer for standard ATS sections.
 */
const HEADING_ALIASES = {
  summary: ['summary', 'professional summary', 'profile', 'career objective', 'about me', 'objective'],
  skills: ['skills', 'technical skills', 'core competencies', 'expertise', 'technologies'],
  experience: ['experience', 'work experience', 'professional experience', 'employment history', 'career journey'],
  education: ['education', 'academic background', 'academic qualifications'],
  projects: ['projects', 'key projects', 'selected projects', 'personal projects'],
  certifications: ['certificates', 'certifications', 'licenses', 'credentials'],
  achievements: ['achievements', 'awards', 'honors', 'key highlights'],
};

export function classifySectionType(section) {
  if (!section) return 'other';
  const type = (section.type || '').toLowerCase();
  if (type && type !== 'custom') {
    if (type === 'certificates') return 'certifications';
    if (type === 'awards') return 'achievements';
    return type;
  }
  const label = (section.label || '').toLowerCase().trim();
  for (const [canonical, aliases] of Object.entries(HEADING_ALIASES)) {
    if (aliases.some((alias) => label.includes(alias))) {
      return canonical;
    }
  }
  return 'other';
}

function hasMeaningfulEntry(entry, sectionType) {
  if (!entry || !entry.data) return false;
  const values = Object.values(entry.data)
    .map((v) => (typeof v === 'string' ? stripHtml(v).trim() : ''))
    .filter(Boolean);
  if (values.length === 0) return false;

  if (sectionType === 'experience') {
    return Boolean(entry.data.company || entry.data.position);
  }
  if (sectionType === 'education') {
    return Boolean(entry.data.school || entry.data.degree);
  }
  if (sectionType === 'projects') {
    return Boolean(entry.data.title);
  }
  if (sectionType === 'skills') {
    return Boolean(entry.data.skillName);
  }
  return values.some((v) => v.length >= 2);
}

/**
 * Resume Structure & Sections Analyzer (Max 20 points)
 */
export function analyzeSections(summaryEntries = [], sections = []) {
  const maxPoints = 20;
  let earned = 0;
  const issues = [];
  const deductions = [];

  const summaryText = (summaryEntries || [])
    .filter((e) => !e.isHidden && e.content)
    .map((e) => stripHtml(e.content))
    .join(' ')
    .trim();

  const buckets = {
    summary: summaryText.length >= 20,
    skills: [],
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    achievements: [],
    other: [],
  };

  const emptySections = [];
  const missingDescriptionEntries = [];

  for (const section of sections || []) {
    const canonical = classifySectionType(section);
    const validEntries = (section.entries || []).filter((e) =>
      hasMeaningfulEntry(e, canonical)
    );

    if (validEntries.length === 0) {
      emptySections.push(section.label || canonical);
    }

    if (canonical === 'experience' || canonical === 'projects') {
      for (const entry of validEntries) {
        const desc = stripHtml(entry.data?.description || '');
        if (!desc) {
          missingDescriptionEntries.push({
            section: section.label || canonical,
            title: entry.data?.position || entry.data?.title || entry.data?.company || 'Entry',
          });
        }
      }
    }

    if (buckets[canonical]) {
      buckets[canonical].push(...validEntries);
    } else {
      buckets.other.push(...validEntries);
    }
  }

  // 1. Summary (4 pts)
  if (buckets.summary) {
    earned += 4;
  } else {
    deductions.push({ points: 4, reason: 'Professional Summary is missing or too short' });
    issues.push({
      id: 'section-missing-summary',
      title: 'Missing or empty Professional Summary',
      explanation: 'Your resume summary is blank or under 20 characters.',
      section: 'Summary',
      targetSectionId: 'summary-section',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Recruiters and ATS keyword indexers scan the top summary for your role focus and core strengths.',
      solution: 'Write a 2–4 sentence summary covering your role, years of experience, and primary skills.',
      autoFixable: false,
    });
  }

  // 2. Work Experience OR Projects (6 pts) — supports students/entry-level with Projects
  const hasExperience = buckets.experience.length > 0;
  const hasProjects = buckets.projects.length > 0;

  if (hasExperience && hasProjects) {
    earned += 6;
  } else if (hasExperience) {
    earned += 6;
  } else if (hasProjects) {
    earned += 4.5;
    deductions.push({ points: 1.5, reason: 'No Work Experience section (only Projects present)' });
    issues.push({
      id: 'section-no-experience-only-projects',
      title: 'Consider adding Work Experience or Internships',
      explanation: 'Projects are present, which is great for entry-level candidates, but no Work Experience entries were found.',
      section: 'Professional Experience',
      targetSectionId: 'add-content',
      severity: SEVERITY.SUGGESTION,
      whyItMatters: 'ATS systems prioritize chronological work history when filtering for mid/senior roles.',
      solution: 'Add internships, freelance work, or full-time roles if applicable.',
      autoFixable: false,
    });
  } else {
    deductions.push({ points: 6, reason: 'Both Work Experience and Projects sections are missing' });
    issues.push({
      id: 'section-missing-experience',
      title: 'Missing Work Experience and Projects',
      explanation: 'No work history or project entries were found on your resume.',
      section: 'Professional Experience',
      targetSectionId: 'add-content',
      severity: SEVERITY.CRITICAL,
      whyItMatters: 'Without experience or projects, ATS systems cannot evaluate your practical background.',
      solution: 'Add a Professional Experience section (or Projects for entry-level/academic profiles).',
      autoFixable: false,
    });
  }

  // 3. Skills (5 pts)
  if (buckets.skills.length >= 3) {
    earned += 5;
  } else if (buckets.skills.length > 0) {
    earned += 2.5;
    deductions.push({ points: 2.5, reason: 'Fewer than 3 skills listed in Skills section' });
    issues.push({
      id: 'section-few-skills',
      title: 'Skills section is sparse',
      explanation: `Only ${buckets.skills.length} skill(s) listed in the dedicated Skills section.`,
      section: 'Skills',
      targetSectionId: 'section-skills',
      severity: SEVERITY.WARNING,
      whyItMatters: 'ATS keyword matching relies heavily on a clear Skills section.',
      solution: 'List at least 5–12 relevant technical and domain skills you genuinely possess.',
      autoFixable: false,
    });
  } else {
    deductions.push({ points: 5, reason: 'Skills section is missing or empty' });
    issues.push({
      id: 'section-missing-skills',
      title: 'Missing Skills section',
      explanation: 'No Skills section with entries was detected.',
      section: 'Skills',
      targetSectionId: 'add-content',
      severity: SEVERITY.CRITICAL,
      whyItMatters: 'Many ATS parsers extract skills directly from a dedicated Skills section.',
      solution: 'Add a Skills section and list your core tools, languages, and methodologies.',
      autoFixable: false,
    });
  }

  // 4. Education (5 pts)
  if (buckets.education.length > 0) {
    earned += 5;
  } else {
    deductions.push({ points: 5, reason: 'Education section is missing or empty' });
    issues.push({
      id: 'section-missing-education',
      title: 'Missing Education section',
      explanation: 'No education entries (degree, school, or coursework) were found.',
      section: 'Education',
      targetSectionId: 'add-content',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Many job requisitions include automated degree or education screening.',
      solution: 'Add your degree, institution, and graduation year.',
      autoFixable: false,
    });
  }

  // Penalty for empty section shells (headings with zero content)
  if (emptySections.length > 0) {
    const penalty = Math.min(3, emptySections.length * 1.5);
    earned = Math.max(0, earned - penalty);
    deductions.push({
      points: penalty,
      reason: `Empty section(s) with no entries: ${emptySections.join(', ')}`,
    });
    issues.push({
      id: 'section-empty-headings',
      title: 'Empty section(s) detected',
      explanation: `These sections have headings without meaningful content: ${emptySections.join(', ')}.`,
      section: emptySections[0],
      targetSectionId: 'content-editor',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Empty headings look unfinished and can confuse section boundary detection in ATS parsers.',
      solution: 'Either populate these sections with entries or remove unused empty sections.',
      autoFixable: false,
    });
  }

  // Entry-level recommendation if no projects and < 2 experience entries
  if (hasExperience && buckets.experience.length <= 1 && !hasProjects) {
    issues.push({
      id: 'section-recommend-projects',
      title: 'Add a Projects section to strengthen your profile',
      explanation: 'With 1 work experience entry, adding 1–2 concrete Projects helps demonstrate hands-on depth.',
      section: 'Projects',
      targetSectionId: 'add-content',
      severity: SEVERITY.SUGGESTION,
      whyItMatters: 'Early-career candidates with project descriptions rank higher on technical keyword searches.',
      solution: 'Use "Add Content" to include relevant Projects with tools and outcomes.',
      autoFixable: false,
    });
  }

  if (missingDescriptionEntries.length > 0) {
    issues.push({
      id: 'section-empty-entry-descriptions',
      title: 'Experience or project entry missing description',
      explanation: `${missingDescriptionEntries.map((m) => `"${m.title}"`).join(', ')} has no description or bullet points.`,
      section: missingDescriptionEntries[0].section,
      targetSectionId: 'content-editor',
      severity: SEVERITY.WARNING,
      whyItMatters: 'Job titles alone do not give ATS systems enough context or keyword coverage.',
      solution: 'Add 2–5 concise bullet points describing what you built or achieved.',
      autoFixable: false,
    });
  }

  return {
    id: 'sections',
    earnedPoints: Math.min(maxPoints, Math.round(earned * 10) / 10),
    maxPoints,
    deductions,
    issues,
    presentSections: {
      summary: buckets.summary,
      experience: hasExperience,
      projects: hasProjects,
      skills: buckets.skills.length > 0,
      education: buckets.education.length > 0,
      certifications: buckets.certifications.length > 0,
      achievements: buckets.achievements.length > 0,
    },
    counts: {
      experience: buckets.experience.length,
      projects: buckets.projects.length,
      skills: buckets.skills.length,
      education: buckets.education.length,
      emptySections: emptySections.length,
    },
  };
}
