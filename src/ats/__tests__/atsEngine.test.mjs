import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeResume } from '../engine/analyzeResume.js';
import { SEVERITY } from '../config/scoringRules.js';

const fullPersonalInfo = {
  name: 'Elena Vance',
  professionalTitle: 'Senior Full Stack Engineer',
  email: 'elena.vance@gmail.com',
  phone: '+1 (415) 890-4120',
  address: 'San Francisco, CA',
  linkedin: 'https://linkedin.com/in/elenavance',
  github: 'https://github.com/elenavance',
};

const fullSummary = [
  {
    id: 1,
    content:
      'Senior Full Stack Engineer with 6 years of experience building scalable React.js, Node.js, TypeScript, and PostgreSQL web applications on AWS.',
    isHidden: false,
  },
];

const fullSections = [
  {
    id: 'exp',
    type: 'experience',
    label: 'Professional Experience',
    entries: [
      {
        id: 10,
        data: {
          company: 'CloudScale Inc',
          position: 'Senior Software Engineer',
          startDate: 'Jan 2022',
          endDate: 'Present',
          location: 'San Francisco, CA',
          description:
            '<ul><li>Architected REST APIs and microservices using Node.js, TypeScript, and PostgreSQL serving 120,000+ daily requests.</li><li>Reduced P95 API latency by 38% through Redis caching and query optimization.</li><li>Mentored 4 engineers and automated CI/CD pipelines with Docker and GitHub Actions.</li></ul>',
        },
      },
    ],
  },
  {
    id: 'edu',
    type: 'education',
    label: 'Education',
    entries: [
      {
        id: 20,
        data: {
          school: 'University of Washington',
          degree: 'B.S.',
          field: 'Computer Science',
          endDate: 'May 2019',
        },
      },
    ],
  },
  {
    id: 'skills',
    type: 'skills',
    label: 'Skills',
    entries: ['JavaScript', 'TypeScript', 'React.js', 'Node.js', 'PostgreSQL', 'AWS', 'Docker', 'Git', 'REST APIs'].map(
      (s, i) => ({ id: 30 + i, data: { skillName: s } })
    ),
  },
];

test('1. Completely empty resume scores low with critical issues', () => {
  const res = analyzeResume({});
  assert.ok(res.overallScore < 30);
  assert.equal(res.band.label, 'Poor');
  assert.ok(res.issueCounts.critical >= 3);
});

test('2. Resume with only personal information flags missing sections', () => {
  const res = analyzeResume({ personalInfo: fullPersonalInfo });
  const contactCat = res.categories.find((c) => c.id === 'contact');
  assert.equal(contactCat.earnedPoints, 10);
  assert.ok(res.issues.some((i) => i.id === 'section-missing-experience'));
  assert.ok(res.issues.some((i) => i.id === 'section-missing-skills'));
});

test('3. Resume with all standard sections achieves high score', () => {
  const res = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: fullSummary,
    sections: fullSections,
    template: { layout: 'single-column', headingFont: 'Inter', bodyFont: 'Inter' },
  });
  assert.ok(res.overallScore >= 80, `Expected >= 80, got ${res.overallScore}`);
  assert.equal(res.issueCounts.critical, 0);
});

test('4. Resume containing multiple projects evaluates project quality', () => {
  const projectSections = [
    {
      id: 'proj',
      type: 'projects',
      label: 'Projects',
      entries: [
        {
          id: 1,
          data: {
            title: 'Real-Time Analytics Dashboard',
            description: '<ul><li>Built interactive React.js and TypeScript dashboard with REST APIs and PostgreSQL.</li></ul>',
          },
        },
        {
          id: 2,
          data: {
            title: 'CI/CD Deployment CLI',
            description: '<ul><li>Automated Docker container builds and AWS deployments cutting release time by 45%.</li></ul>',
          },
        },
      ],
    },
    ...fullSections.slice(1),
  ];
  const res = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: fullSummary,
    sections: projectSections,
  });
  assert.equal(res.health.sectionCounts.projects, 2);
  assert.equal(res.health.contentStats.entriesAnalyzed, 2);
});

test('5. Resume containing multiple experiences analyzes all entries', () => {
  const multiExp = [
    {
      ...fullSections[0],
      entries: [
        ...fullSections[0].entries,
        {
          id: 11,
          data: {
            company: 'Northline Labs',
            position: 'Software Engineer',
            startDate: 'Jun 2019',
            endDate: 'Dec 2021',
            description: '<ul><li>Developed responsive React.js components and Python backend endpoints.</li></ul>',
          },
        },
      ],
    },
    ...fullSections.slice(1),
  ];
  const res = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: fullSummary,
    sections: multiExp,
  });
  assert.equal(res.health.sectionCounts.experience, 2);
  assert.equal(res.health.contentStats.entriesAnalyzed, 2);
});

test('6. Resume with invalid email and phone flags contact validation issues', () => {
  const res = analyzeResume({
    personalInfo: {
      name: 'John Doe',
      email: 'not-an-email',
      phone: '123',
    },
  });
  assert.ok(res.issues.some((i) => i.id === 'contact-invalid-name'));
  assert.ok(res.issues.some((i) => i.id === 'contact-invalid-email'));
  assert.ok(res.issues.some((i) => i.id === 'contact-invalid-phone'));
});

test('7. Resume with missing skills deducts skills points and flags critical issue', () => {
  const res = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: [{ id: 1, content: 'Experienced coordinator managing operations.', isHidden: false }],
    sections: [fullSections[1]],
  });
  const skillsCat = res.categories.find((c) => c.id === 'skills');
  assert.ok(skillsCat.earnedPoints < 10);
  assert.ok(res.issues.some((i) => i.id === 'section-missing-skills'));
});

test('8. Resume with a pasted job description activates Mode B matching', () => {
  const jd = 'Required: React.js, TypeScript, Node.js, PostgreSQL, Python, Kubernetes. Preferred: GraphQL.';
  const res = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: fullSummary,
    sections: fullSections,
    jobDescription: jd,
  });
  assert.equal(res.keywords.mode, 'job-match');
  assert.ok(res.keywords.jdMatch.hasJobDescription);
  assert.ok(res.keywords.jdMatch.missingKeywords.some((m) => m.keyword === 'Python'));
  assert.ok(res.keywords.jdMatch.partiallyMatchedKeywords.some((p) => p.keyword === 'Kubernetes'));
});

test('9. Resume with matching keywords achieves high JD match percentage', () => {
  const jd = 'Required: JavaScript, TypeScript, React.js, Node.js, PostgreSQL, AWS, Docker.';
  const res = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: fullSummary,
    sections: fullSections,
    jobDescription: jd,
  });
  assert.equal(res.keywords.jdMatch.matchPercentage, 100);
  assert.equal(res.keywords.jdMatch.missingKeywords.length, 0);
});

test('10. Resume with no matching keywords reports 0% JD match', () => {
  const jd = 'Required: Salesforce, Tableau, Power BI, Excel.';
  const res = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: fullSummary,
    sections: fullSections,
    jobDescription: jd,
  });
  assert.equal(res.keywords.jdMatch.matchPercentage, 0);
  assert.equal(res.keywords.jdMatch.importantMissingKeywords.length, 4);
});

test('11. Resume with incomplete data handles null/undefined safely without crashing', () => {
  const res = analyzeResume({
    personalInfo: { name: null, email: undefined },
    summaryEntries: null,
    sections: [{ type: 'experience', label: 'Experience', entries: [{ id: 1, data: {} }] }],
    template: null,
  });
  assert.equal(typeof res.overallScore, 'number');
  assert.ok(res.issues.some((i) => i.id === 'section-empty-headings'));
});

test('12. Resume with very long descriptions flags dense paragraph and verbosity', () => {
  const longDesc = Array(90).fill('implemented scalable system modules').join(' ');
  const res = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: fullSummary,
    sections: [
      {
        id: 'exp',
        type: 'experience',
        label: 'Experience',
        entries: [{ id: 1, data: { company: 'Corp', position: 'Dev', description: longDesc } }],
      },
    ],
  });
  assert.ok(res.issues.some((i) => i.id.startsWith('content-long-para-')));
  assert.ok(res.issues.some((i) => i.id === 'readability-repeated-words'));
});

test('13. Resume with duplicate keywords deduplicates canonical skills', () => {
  const res = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: [{ id: 1, content: 'React, reactjs, React.js, JavaScript, JS, js.', isHidden: false }],
    sections: [
      {
        id: 'skills',
        type: 'skills',
        label: 'Skills',
        entries: [
          { id: 1, data: { skillName: 'React' } },
          { id: 2, data: { skillName: 'React.js' } },
          { id: 3, data: { skillName: 'JavaScript' } },
        ],
      },
    ],
  });
  const reactMatches = res.keywords.extracted.found.filter((k) => k.canonical === 'React.js');
  const jsMatches = res.keywords.extracted.found.filter((k) => k.canonical === 'JavaScript');
  assert.equal(reactMatches.length, 1);
  assert.equal(jsMatches.length, 1);
});

test('14. Live state update recalculates score immediately', () => {
  const before = analyzeResume({ personalInfo: { name: 'Elena Vance' } });
  const after = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: fullSummary,
    sections: fullSections,
  });
  assert.ok(after.overallScore > before.overallScore);
});

test('15. Formatting problems in generated export DOM are detected', () => {
  const mockPreviewDom = {
    querySelectorAll(selector) {
      if (selector === 'table') return [{}];
      if (selector === 'svg') return Array(18).fill({});
      return [];
    },
  };
  const res = analyzeResume({
    personalInfo: fullPersonalInfo,
    summaryEntries: fullSummary,
    sections: fullSections,
    template: { layout: 'two-column', headingFont: 'Inter', bodyFont: 'Inter' },
    previewElement: mockPreviewDom,
  });
  assert.ok(res.issues.some((i) => i.id === 'format-tables-detected' && i.severity === SEVERITY.CRITICAL));
  assert.ok(res.issues.some((i) => i.id === 'format-multi-column'));
  assert.equal(res.health.formattingChecks.domInspection.verified, true);
  assert.equal(res.health.formattingChecks.domInspection.pdfBinaryVerification.status, 'unverified');
});
