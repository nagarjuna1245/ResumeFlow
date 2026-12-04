import { memo, useRef, useLayoutEffect, useState } from 'react';
import { Mail, Phone, MapPin, Globe, Award, CheckCircle2, FolderGit2 } from 'lucide-react';

const DENSITY_SPACING = {
  compact: {
    padding: 'p-6',
    sectionGap: 'space-y-3',
    itemGap: 'space-y-2',
    bulletGap: 'space-y-0.5',
    fontSize: 'text-[12px]',
    titleSize: 'text-2xl',
    h2Size: 'text-[13px]',
    badgeSize: 'text-[10.5px]',
  },
  comfortable: {
    padding: 'p-7',
    sectionGap: 'space-y-3.5',
    itemGap: 'space-y-2.5',
    bulletGap: 'space-y-1',
    fontSize: 'text-[12.5px]',
    titleSize: 'text-3xl',
    h2Size: 'text-[14px]',
    badgeSize: 'text-[11px]',
  },
  spacious: {
    padding: 'p-8',
    sectionGap: 'space-y-4',
    itemGap: 'space-y-3',
    bulletGap: 'space-y-1',
    fontSize: 'text-[13px]',
    titleSize: 'text-4xl',
    h2Size: 'text-[15px]',
    badgeSize: 'text-[11.5px]',
  },
};

function SectionHeading({ title, accentColor, headingFont, h2Size }) {
  return (
    <div
      className="border-b pb-1 mb-2 flex items-center gap-2"
      style={{ borderColor: `${accentColor}40` }}
    >
      <div className="w-1.5 h-3.5 rounded-sm shrink-0" style={{ backgroundColor: accentColor }} />
      <h3
        className={`${h2Size} font-bold tracking-tight uppercase`}
        style={{ color: accentColor, fontFamily: headingFont }}
      >
        {title}
      </h3>
    </div>
  );
}

function renderSummaryBlock(summary, fontSize) {
  if (!summary) return null;
  const hasHtml = /<[a-z][\s\S]*>/i.test(summary);
  if (hasHtml) {
    return (
      <div
        className={`${fontSize} text-gray-700 leading-relaxed [&_ul]:list-disc [&_ul]:pl-4`}
        dangerouslySetInnerHTML={{ __html: summary }}
      />
    );
  }
  return <p className={`${fontSize} text-gray-700 leading-relaxed`}>{summary}</p>;
}

export function deriveFullResumeSections(resume) {
  const cat = resume?.category || 'General';
  const seniority = resume?.seniority || 'Mid';
  const s0 = resume?.skills?.[0] || 'Core Systems';
  const s1 = resume?.skills?.[1] || 'Team Leadership';
  const s2 = resume?.skills?.[2] || 'Process Optimization';

  const certMap = {
    'Software Engineering': [
      'AWS Certified Solutions Architect – Associate',
      `Certified ${s0} & Cloud Native Practitioner`,
      'HashiCorp Certified Terraform Associate',
    ],
    'Data Analysis': [
      'Google Data Analytics Professional Certificate',
      `Microsoft Certified: Power BI & ${s0} Analyst`,
      'Snowflake SnowPro Core Certification',
    ],
    'Product Design': [
      'Nielsen Norman Group (NN/g) UX Master Certification',
      'Design Systems Architecture & Accessibility (WCAG AA)',
      'Interaction Design Foundation – UI/UX Lead',
    ],
    Marketing: [
      'Google Analytics 4 & Attribution Modeling Certified',
      'HubSpot Revenue Operations & Growth Marketing',
      'Meta Certified Media Strategy Professional',
    ],
    Finance: [
      'Chartered Financial Analyst (CFA) Level II Candidate',
      'Financial Modeling & Valuation Analyst (FMVA)',
      'Bloomberg Market Concepts (BMC) Certified',
    ],
    Healthcare: [
      'Board Certified Clinical Operations Specialist',
      'HIPAA Privacy, Compliance & Patient Safety Lead',
      'Certified Professional in Healthcare Quality (CPHQ)',
    ],
    'Human Resources': [
      'SHRM Senior Certified Professional (SHRM-SCP)',
      'Strategic Workforce Planning & People Analytics',
      'Certified Compensation & Benefits Specialist',
    ],
    Operations: [
      'Lean Six Sigma Black Belt Certification',
      'APICS Certified Supply Chain Professional (CSCP)',
      'ISO 9001 Quality Management Lead Auditor',
    ],
    Sales: [
      'MEDDPICC Enterprise Sales Methodology Certified',
      'Sandler Strategic Account Management',
      'Salesforce Revenue Cloud Specialist',
    ],
    'Project Management': [
      'Project Management Professional (PMP)',
      'Certified ScrumMaster (CSM) & SAFe Agilist',
      'PMI Agile Certified Practitioner (PMI-ACP)',
    ],
    Content: [
      'Content Marketing Institute – Editorial Strategy',
      'Technical SEO & Organic Growth Certification',
      'Brand Voice & Multi-Channel Copywriting Lead',
    ],
    'Customer Success': [
      'Certified Customer Success Manager (CCSM)',
      'Enterprise Retention & Net Revenue Expansion',
      'Gainsight Customer Journey Architect',
    ],
  };

  const projectMap = {
    'Software Engineering': [
      {
        name: `Distributed ${s0} Telemetry Pipeline`,
        detail: `Designed fault-tolerant ingestion service with ${s1} and ${s2}, cutting P99 latency by 38% across 120k daily events.`,
      },
      {
        name: 'Zero-Downtime CI/CD Release Platform',
        detail: 'Automated canary rollbacks and contract testing across 14 microservices, reducing release rollbacks by 64%.',
      },
    ],
    'Data Analysis': [
      {
        name: `Executive ${s0} Forecasting Engine`,
        detail: `Built automated cohort and churn models using ${s1}, improving quarterly revenue forecast accuracy to 94.2%.`,
      },
      {
        name: 'Self-Serve BI Metric Warehouse',
        detail: 'Unified 18 fragmented data tables into governed reporting views used weekly by 85+ stakeholders.',
      },
    ],
    'Product Design': [
      {
        name: `Multi-Brand ${s0} Design System`,
        detail: `Standardized 60+ accessible components and tokens with ${s1}, accelerating engineering handoff by 45%.`,
      },
      {
        name: 'Guided Onboarding Flow Redesign',
        detail: 'Ran 24 moderated usability sessions and shipped interactive checklists that lifted Day-7 activation by 28%.',
      },
    ],
  };

  const certifications =
    resume?.certifications?.length > 0
      ? resume.certifications
      : certMap[cat] || [
          `Certified ${s0} Specialist`,
          `${seniority}-Level ${cat} Credential`,
          `${s1} & Agile Delivery Certificate`,
        ];

  const projects =
    resume?.projects?.length > 0
      ? resume.projects
      : projectMap[cat] || [
          {
            name: `Enterprise ${s0} Modernization Initiative`,
            detail: `Spearheaded cross-team rollout leveraging ${s1} and ${s2}, delivering 30% faster turnaround and measurable ROI.`,
          },
          {
            name: `${cat} Playbook & Automation Suite`,
            detail: `Documented repeatable workflows and quality benchmarks adopted by 25+ team members across regional offices.`,
          },
        ];

  const achievements =
    resume?.achievements?.length > 0
      ? resume.achievements
      : [
          `Recognized for ${seniority.toLowerCase()}-level ownership across ${s0}, ${s1}, and cross-functional delivery.`,
          'Exceeded quarterly KPI targets for 6 consecutive quarters while mentoring junior teammates.',
          'Partnered directly with leadership to standardize best practices and cut operational overhead by 22%.',
        ];

  const languages =
    resume?.languages?.length > 0
      ? resume.languages
      : [
          { name: 'English', level: 'Native / Fluent' },
          { name: 'Spanish', level: 'Professional Working' },
        ];

  return { certifications, projects, achievements, languages };
}

function ResumeDocument({ template, resume, className = '' }) {
  const {
    layout = 'single-column',
    accentColor = '#E11D48',
    headingFont = '"General Sans", sans-serif',
    bodyFont = '"Plus Jakarta Sans", sans-serif',
    density = 'comfortable',
  } = template || {};

  const spacing = DENSITY_SPACING[density] || DENSITY_SPACING.comfortable;

  const email = resume?.contact?.email || resume?.email || 'contact@example.com';
  const phone = resume?.contact?.phone || resume?.phone || '(555) 234-5678';
  const location = resume?.contact?.location || resume?.location || 'San Francisco, CA';
  const website = resume?.contact?.linkedin || resume?.website || '';

  const { certifications, projects, achievements, languages } = deriveFullResumeSections(resume);

  // Auto-fit entire content onto 1 exact A4 page (800 x 1131) in real time with zero gaps
  const innerRef = useRef(null);
  const [fitScale, setFitScale] = useState(1);

  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const naturalHeight = el.scrollHeight;
    if (naturalHeight > 1131) {
      setFitScale(Math.max(0.62, 1131 / naturalHeight));
    } else if (naturalHeight > 700 && naturalHeight < 1070) {
      // Gently expand slightly when slightly under 1131 so page feels full and balanced
      setFitScale(Math.min(1.06, 1110 / naturalHeight));
    } else {
      setFitScale(1);
    }
  }, [resume, template]);

  const renderContactInfo = (horizontal = true) => (
    <div
      className={`flex ${
        horizontal ? 'flex-wrap items-center gap-x-4 gap-y-1' : 'flex-col gap-1.5'
      } text-[11.5px] text-gray-600`}
    >
      {email && (
        <div className="flex items-center gap-1.5">
          <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
          <span className="truncate">{email}</span>
        </div>
      )}
      {phone && (
        <div className="flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
          <span>{phone}</span>
        </div>
      )}
      {location && (
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
          <span>{location}</span>
        </div>
      )}
      {website && (
        <div className="flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
          <span className="truncate">{website}</span>
        </div>
      )}
    </div>
  );

  const renderExperience = () => (
    <div className={spacing.itemGap}>
      {(resume?.experience || []).map((exp, idx) => {
        const period =
          exp.period ||
          (exp.startDate || exp.endDate
            ? `${exp.startDate || ''}${exp.startDate && exp.endDate ? ' – ' : ''}${exp.endDate || ''}`
            : '');
        const expLocation = exp.location || location;

        return (
          <div key={idx} className="relative">
            <div className="flex justify-between items-baseline flex-wrap gap-1">
              <h4
                className="font-bold text-gray-900 text-[13.5px]"
                style={{ fontFamily: headingFont }}
              >
                {exp.role}
              </h4>
              {period && (
                <span className="text-[11px] font-medium text-gray-500">
                  {period}
                </span>
              )}
            </div>
            <div className="text-[12px] font-semibold text-gray-700">
              {exp.company}
              {expLocation ? (
                <>
                  {' '}
                  • <span className="text-gray-500 font-normal">{expLocation}</span>
                </>
              ) : null}
            </div>
            {exp.descriptionHtml ? (
              <div
                className={`mt-1 text-gray-700 ${spacing.fontSize} leading-snug [&_ul]:list-disc [&_ul]:pl-4 [&_ul]:space-y-0.5`}
                dangerouslySetInnerHTML={{ __html: exp.descriptionHtml }}
              />
            ) : (
              <ul
                className={`mt-1 ${spacing.bulletGap} list-disc list-outside pl-4 text-gray-700 ${spacing.fontSize} leading-snug`}
              >
                {(exp.bullets || []).map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );

  const renderProjects = () => (
    <div className="grid grid-cols-2 gap-3.5">
      {projects.map((proj, idx) => (
        <div
          key={idx}
          className="p-2.5 rounded-lg border border-gray-200/90 bg-gray-50/70"
        >
          <div className="flex items-center gap-1.5 font-bold text-[12px] text-gray-900">
            <FolderGit2 className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
            <span className="truncate">{proj.name}</span>
          </div>
          <p className="text-[11.5px] text-gray-600 leading-snug mt-1">
            {proj.detail}
          </p>
        </div>
      ))}
    </div>
  );

  const renderEducation = () => (
    <div className={spacing.itemGap}>
      {(resume?.education || []).map((edu, idx) => (
        <div key={idx}>
          <div className="flex justify-between items-baseline flex-wrap gap-1">
            <h4
              className="font-bold text-gray-900 text-[13px]"
              style={{ fontFamily: headingFont }}
            >
              {edu.degree}
            </h4>
            <span className="text-[11px] font-medium text-gray-500">{edu.year}</span>
          </div>
          <div className="text-[12px] text-gray-700 font-medium">{edu.school}</div>
          {edu.honors && (
            <div className="text-[11px] text-gray-500 italic mt-0.5">{edu.honors}</div>
          )}
        </div>
      ))}
    </div>
  );

  const renderSkills = () => (
    <div className="flex flex-wrap gap-1.5">
      {(resume?.skills || []).map((skill, idx) => (
        <span
          key={idx}
          className={`${spacing.badgeSize} font-medium px-2 py-0.5 rounded-md border`}
          style={{
            borderColor: `${accentColor}33`,
            backgroundColor: `${accentColor}0D`,
            color: '#1F2937',
          }}
        >
          {skill}
        </span>
      ))}
    </div>
  );

  const renderCertificationsAndHighlights = () => (
    <div className="grid grid-cols-2 gap-6 pt-1">
      <section>
        <SectionHeading
          title="Certifications"
          accentColor={accentColor}
          headingFont={headingFont}
          h2Size={spacing.h2Size}
        />
        <ul className="space-y-1 text-[11.5px] text-gray-700">
          {certifications.map((cert, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <Award className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: accentColor }} />
              <span>{cert}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionHeading
          title="Achievements & Languages"
          accentColor={accentColor}
          headingFont={headingFont}
          h2Size={spacing.h2Size}
        />
        <ul className="space-y-1 text-[11.5px] text-gray-700 mb-1.5">
          {achievements.slice(0, 2).map((item, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: accentColor }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-gray-600 pt-1 border-t border-gray-100">
          {languages.map((lang, i) => (
            <span key={i}>
              <strong className="text-gray-800">{lang.name}:</strong> {lang.level}
            </span>
          ))}
        </div>
      </section>
    </div>
  );

  return (
    <div
      className={`w-[800px] h-[1131px] bg-white text-gray-900 shadow-sm box-border select-none leading-normal overflow-hidden ${className}`}
      style={{ fontFamily: bodyFont }}
    >
      <div
        ref={innerRef}
        className={spacing.padding}
        style={{
          width: `${800 / fitScale}px`,
          transform: fitScale !== 1 ? `scale(${fitScale})` : undefined,
          transformOrigin: 'top left',
        }}
      >
        {/* ========================================================
            LAYOUT 1: SINGLE COLUMN
            ======================================================== */}
        {layout === 'single-column' && (
          <div className={spacing.sectionGap}>
            <header className="border-b pb-3" style={{ borderColor: `${accentColor}33` }}>
              <h1
                className={`${spacing.titleSize} font-bold tracking-tight text-gray-900`}
                style={{ fontFamily: headingFont }}
              >
                {resume.name}
              </h1>
              <h2 className="text-base font-semibold mt-0.5" style={{ color: accentColor }}>
                {resume.title}
              </h2>
              <div className="mt-2">{renderContactInfo(true)}</div>
            </header>

            {resume.summary && (
              <section>
                <SectionHeading
                  title="Professional Summary"
                  accentColor={accentColor}
                  headingFont={headingFont}
                  h2Size={spacing.h2Size}
                />
                {renderSummaryBlock(resume.summary, spacing.fontSize)}
              </section>
            )}

            {resume.experience?.length > 0 && (
              <section>
                <SectionHeading
                  title="Work Experience"
                  accentColor={accentColor}
                  headingFont={headingFont}
                  h2Size={spacing.h2Size}
                />
                {renderExperience()}
              </section>
            )}

            <section>
              <SectionHeading
                title="Selected Projects & Initiatives"
                accentColor={accentColor}
                headingFont={headingFont}
                h2Size={spacing.h2Size}
              />
              {renderProjects()}
            </section>

            <div className="grid grid-cols-2 gap-6">
              {resume.education?.length > 0 && (
                <section>
                  <SectionHeading
                    title="Education"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  {renderEducation()}
                </section>
              )}
              {resume.skills?.length > 0 && (
                <section>
                  <SectionHeading
                    title="Core Competencies"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  {renderSkills()}
                </section>
              )}
            </div>

            {renderCertificationsAndHighlights()}
          </div>
        )}

        {/* ========================================================
            LAYOUT 2: TWO COLUMN
            ======================================================== */}
        {layout === 'two-column' && (
          <div className={spacing.sectionGap}>
            <header
              className="border-b-2 pb-3 flex justify-between items-end gap-4"
              style={{ borderColor: accentColor }}
            >
              <div>
                <h1
                  className={`${spacing.titleSize} font-bold text-gray-900`}
                  style={{ fontFamily: headingFont }}
                >
                  {resume.name}
                </h1>
                <h2 className="text-base font-semibold mt-0.5" style={{ color: accentColor }}>
                  {resume.title}
                </h2>
              </div>
              <div>{renderContactInfo(false)}</div>
            </header>

            {resume.summary && (
              <div
                className="italic bg-gray-50 p-3 rounded-lg border-l-4"
                style={{ borderColor: accentColor }}
              >
                {renderSummaryBlock(resume.summary, spacing.fontSize)}
              </div>
            )}

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-7 space-y-4">
                {resume.experience?.length > 0 && (
                  <section>
                    <SectionHeading
                      title="Experience"
                      accentColor={accentColor}
                      headingFont={headingFont}
                      h2Size={spacing.h2Size}
                    />
                    {renderExperience()}
                  </section>
                )}

                <section>
                  <SectionHeading
                    title="Key Projects"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  <div className="space-y-2">
                    {projects.map((proj, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-gray-50 border border-gray-200/80">
                        <div className="font-bold text-[12px] text-gray-900">{proj.name}</div>
                        <p className="text-[11.5px] text-gray-600 mt-0.5">{proj.detail}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="col-span-5 space-y-4">
                {resume.skills?.length > 0 && (
                  <section>
                    <SectionHeading
                      title="Key Skills"
                      accentColor={accentColor}
                      headingFont={headingFont}
                      h2Size={spacing.h2Size}
                    />
                    {renderSkills()}
                  </section>
                )}

                {resume.education?.length > 0 && (
                  <section>
                    <SectionHeading
                      title="Education"
                      accentColor={accentColor}
                      headingFont={headingFont}
                      h2Size={spacing.h2Size}
                    />
                    {renderEducation()}
                  </section>
                )}

                <section>
                  <SectionHeading
                    title="Certifications"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  <ul className="space-y-1.5 text-[11.5px] text-gray-700">
                    {certifications.map((cert, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Award
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: accentColor }}
                        />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <SectionHeading
                    title="Achievements"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  <ul className="space-y-1.5 text-[11.5px] text-gray-700">
                    {achievements.slice(0, 2).map((ach, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: accentColor }}
                        />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <SectionHeading
                    title="Languages"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  <div className="space-y-1 text-[11.5px] text-gray-700">
                    {languages.map((lang, i) => (
                      <div key={i} className="flex justify-between">
                        <span className="font-semibold">{lang.name}</span>
                        <span className="text-gray-500">{lang.level}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            LAYOUT 3: SIDEBAR LEFT
            ======================================================== */}
        {layout === 'sidebar-left' && (
          <div className="grid grid-cols-12 gap-6">
            <div
              className="col-span-4 p-5 rounded-xl space-y-5"
              style={{
                backgroundColor: `${accentColor}0C`,
                borderRight: `2px solid ${accentColor}25`,
              }}
            >
              <div>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-lg font-bold mb-3 shadow-sm"
                  style={{ backgroundColor: accentColor }}
                >
                  {(resume.name || 'U')
                    .split(' ')
                    .filter(Boolean)
                    .map((n) => n[0])
                    .join('')}
                </div>
                <h1
                  className="text-2xl font-bold text-gray-900 leading-tight"
                  style={{ fontFamily: headingFont }}
                >
                  {resume.name}
                </h1>
                <p className="text-sm font-semibold mt-1" style={{ color: accentColor }}>
                  {resume.title}
                </p>
              </div>

              <div>
                <h3 className="text-xs uppercase font-bold tracking-wider text-gray-600 mb-2">
                  Contact
                </h3>
                {renderContactInfo(false)}
              </div>

              {resume.education?.length > 0 && (
                <div>
                  <h3 className="text-xs uppercase font-bold tracking-wider text-gray-600 mb-2">
                    Education
                  </h3>
                  {renderEducation()}
                </div>
              )}

              {resume.skills?.length > 0 && (
                <div>
                  <h3 className="text-xs uppercase font-bold tracking-wider text-gray-600 mb-2">
                    Skills
                  </h3>
                  {renderSkills()}
                </div>
              )}

              <div>
                <h3 className="text-xs uppercase font-bold tracking-wider text-gray-600 mb-2">
                  Certifications
                </h3>
                <ul className="space-y-1.5 text-[11px] text-gray-700">
                  {certifications.map((cert, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Award className="w-3 h-3 shrink-0 mt-0.5" style={{ color: accentColor }} />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs uppercase font-bold tracking-wider text-gray-600 mb-2">
                  Languages
                </h3>
                <div className="space-y-1">
                  {languages.map((lang, i) => (
                    <div key={i} className="flex justify-between text-[11.5px] text-gray-700">
                      <span className="font-medium">{lang.name}</span>
                      <span className="text-gray-500">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={`col-span-8 ${spacing.sectionGap}`}>
              {resume.summary && (
                <section>
                  <SectionHeading
                    title="Profile"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  {renderSummaryBlock(resume.summary, spacing.fontSize)}
                </section>
              )}

              {resume.experience?.length > 0 && (
                <section>
                  <SectionHeading
                    title="Experience"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  {renderExperience()}
                </section>
              )}

              <section>
                <SectionHeading
                  title="Selected Projects"
                  accentColor={accentColor}
                  headingFont={headingFont}
                  h2Size={spacing.h2Size}
                />
                <div className="space-y-2">
                  {projects.map((proj, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-gray-50 border border-gray-200/80">
                      <div className="font-bold text-[12px] text-gray-900">{proj.name}</div>
                      <p className="text-[11.5px] text-gray-600 mt-0.5">{proj.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <SectionHeading
                  title="Key Highlights"
                  accentColor={accentColor}
                  headingFont={headingFont}
                  h2Size={spacing.h2Size}
                />
                <ul className="space-y-1.5 text-[12px] text-gray-700">
                  {achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <CheckCircle2
                        className="w-3.5 h-3.5 shrink-0 mt-0.5"
                        style={{ color: accentColor }}
                      />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        )}

        {/* ========================================================
            LAYOUT 4: SIDEBAR RIGHT
            ======================================================== */}
        {layout === 'sidebar-right' && (
          <div className="grid grid-cols-12 gap-6">
            <div className={`col-span-8 ${spacing.sectionGap}`}>
              <header className="border-b pb-3" style={{ borderColor: `${accentColor}40` }}>
                <h1
                  className={`${spacing.titleSize} font-bold text-gray-900`}
                  style={{ fontFamily: headingFont }}
                >
                  {resume.name}
                </h1>
                <h2 className="text-base font-semibold mt-0.5" style={{ color: accentColor }}>
                  {resume.title}
                </h2>
              </header>

              {resume.summary && (
                <section>
                  <SectionHeading
                    title="About Me"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  {renderSummaryBlock(resume.summary, spacing.fontSize)}
                </section>
              )}

              {resume.experience?.length > 0 && (
                <section>
                  <SectionHeading
                    title="Employment History"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  {renderExperience()}
                </section>
              )}

              <section>
                <SectionHeading
                  title="Selected Projects"
                  accentColor={accentColor}
                  headingFont={headingFont}
                  h2Size={spacing.h2Size}
                />
                <div className="space-y-2">
                  {projects.map((proj, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-gray-50 border border-gray-200/80">
                      <div className="font-bold text-[12px] text-gray-900">{proj.name}</div>
                      <p className="text-[11.5px] text-gray-600 mt-0.5">{proj.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <SectionHeading
                  title="Key Achievements"
                  accentColor={accentColor}
                  headingFont={headingFont}
                  h2Size={spacing.h2Size}
                />
                <ul className="space-y-1.5 text-[12px] text-gray-700">
                  {achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <CheckCircle2
                        className="w-3.5 h-3.5 shrink-0 mt-0.5"
                        style={{ color: accentColor }}
                      />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div
              className="col-span-4 p-5 rounded-xl space-y-5"
              style={{
                backgroundColor: `${accentColor}0C`,
                borderLeft: `2px solid ${accentColor}25`,
              }}
            >
              <div>
                <h3 className="text-xs uppercase font-bold tracking-wider text-gray-600 mb-2">
                  Details
                </h3>
                {renderContactInfo(false)}
              </div>

              {resume.skills?.length > 0 && (
                <div>
                  <h3 className="text-xs uppercase font-bold tracking-wider text-gray-600 mb-2">
                    Expertise
                  </h3>
                  {renderSkills()}
                </div>
              )}

              {resume.education?.length > 0 && (
                <div>
                  <h3 className="text-xs uppercase font-bold tracking-wider text-gray-600 mb-2">
                    Education
                  </h3>
                  {renderEducation()}
                </div>
              )}

              <div>
                <h3 className="text-xs uppercase font-bold tracking-wider text-gray-600 mb-2">
                  Certifications
                </h3>
                <ul className="space-y-1.5 text-[11px] text-gray-700">
                  {certifications.map((c, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Award className="w-3 h-3 shrink-0 mt-0.5" style={{ color: accentColor }} />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs uppercase font-bold tracking-wider text-gray-600 mb-2">
                  Languages
                </h3>
                <div className="space-y-1 text-[11.5px] text-gray-700">
                  {languages.map((lang, i) => (
                    <div key={i} className="flex justify-between">
                      <span className="font-medium">{lang.name}</span>
                      <span className="text-gray-500">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            LAYOUT 5: TIMELINE
            ======================================================== */}
        {layout === 'timeline' && (
          <div className={spacing.sectionGap}>
            <header className="text-center pb-3 border-b" style={{ borderColor: `${accentColor}33` }}>
              <h1
                className={`${spacing.titleSize} font-bold text-gray-900 tracking-tight`}
                style={{ fontFamily: headingFont }}
              >
                {resume.name}
              </h1>
              <div className="text-base font-semibold mt-0.5" style={{ color: accentColor }}>
                {resume.title}
              </div>
              <div className="mt-2 flex justify-center">{renderContactInfo(true)}</div>
            </header>

            {resume.summary && (
              <section className="text-center max-w-2xl mx-auto">
                {renderSummaryBlock(resume.summary, spacing.fontSize)}
              </section>
            )}

            {resume.experience?.length > 0 && (
              <section>
                <SectionHeading
                  title="Career Journey"
                  accentColor={accentColor}
                  headingFont={headingFont}
                  h2Size={spacing.h2Size}
                />
                <div
                  className="relative pl-6 border-l-2 ml-2 mt-2 space-y-4"
                  style={{ borderColor: `${accentColor}55` }}
                >
                  {(resume?.experience || []).map((exp, idx) => {
                    const period =
                      exp.period ||
                      (exp.startDate || exp.endDate
                        ? `${exp.startDate || ''}${exp.startDate && exp.endDate ? ' – ' : ''}${exp.endDate || ''}`
                        : '');
                    const expLocation = exp.location || location;

                    return (
                      <div key={idx} className="relative">
                        <div
                          className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full border-2 bg-white"
                          style={{ borderColor: accentColor, backgroundColor: accentColor }}
                        />
                        <div className="flex justify-between items-baseline flex-wrap gap-1">
                          <h4
                            className="font-bold text-gray-900"
                            style={{ fontFamily: headingFont }}
                          >
                            {exp.role}
                          </h4>
                          {period && (
                            <span
                              className="text-xs font-semibold px-2 py-0.5 rounded"
                              style={{ backgroundColor: `${accentColor}1A`, color: accentColor }}
                            >
                              {period}
                            </span>
                          )}
                        </div>
                        <div className="text-[12.5px] font-medium text-gray-700">
                          {exp.company} • {expLocation}
                        </div>
                        {exp.descriptionHtml ? (
                          <div
                            className={`mt-1 text-gray-700 ${spacing.fontSize} leading-snug [&_ul]:list-disc [&_ul]:pl-4 [&_ul]:space-y-0.5`}
                            dangerouslySetInnerHTML={{ __html: exp.descriptionHtml }}
                          />
                        ) : (
                          <ul
                            className={`mt-1 ${spacing.bulletGap} list-disc list-outside pl-4 text-gray-700 ${spacing.fontSize} leading-snug`}
                          >
                            {(exp.bullets || []).map((bullet, bIdx) => (
                              <li key={bIdx}>{bullet}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            <section>
              <SectionHeading
                title="Selected Projects & Initiatives"
                accentColor={accentColor}
                headingFont={headingFont}
                h2Size={spacing.h2Size}
              />
              {renderProjects()}
            </section>

            <div className="grid grid-cols-2 gap-6">
              {resume.education?.length > 0 && (
                <section>
                  <SectionHeading
                    title="Education"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  {renderEducation()}
                </section>
              )}
              {resume.skills?.length > 0 && (
                <section>
                  <SectionHeading
                    title="Skills"
                    accentColor={accentColor}
                    headingFont={headingFont}
                    h2Size={spacing.h2Size}
                  />
                  {renderSkills()}
                </section>
              )}
            </div>

            {renderCertificationsAndHighlights()}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(ResumeDocument);
