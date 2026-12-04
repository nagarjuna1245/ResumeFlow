// Auto-generated realistic mock resume dataset — 60 entries across 12 industries x 5 seniority levels
// Used to populate live template thumbnails and the hero mockup with real, varied content.

/**
 * @typedef {Object} Experience
 * @property {string} company
 * @property {string} role
 * @property {string} startDate
 * @property {string} endDate
 * @property {string[]} bullets
 */

/**
 * @typedef {Object} Education
 * @property {string} school
 * @property {string} degree
 * @property {string} year
 */

/**
 * @typedef {Object} Contact
 * @property {string} email
 * @property {string} phone
 * @property {string} location
 * @property {string} linkedin
 */

/**
 * @typedef {Object} Resume
 * @property {string} id
 * @property {string} name
 * @property {string} title
 * @property {string} category
 * @property {'Entry' | 'Junior' | 'Mid' | 'Senior' | 'Executive'} seniority
 * @property {Contact} contact
 * @property {string} summary
 * @property {Experience[]} experience
 * @property {Education[]} education
 * @property {string[]} skills
 */

export const resumeData = [
  {
    id: 'resume-01',
    name: 'Grace Reyes',
    title: 'Junior Software Engineer',
    category: 'Software Engineering',
    seniority: 'Entry',
    contact: {
      email: 'grace.reyes@example.com',
      phone: '(484) 206-3615',
      location: 'Portland, OR',
      linkedin: 'linkedin.com/in/gracereyes'
    },
    summary: 'Motivated Junior Software Engineer with 3+ years of experience building scalable web applications and cloud-based solutions. Specializing in Kubernetes orchestration, GraphQL API development, and modern JavaScript frameworks. Passionate about clean code, test-driven development, and continuous learning. Proven track record of delivering measurable results in fast-paced, cross-functional environments while collaborating effectively with product and design teams.',
    experience: [
      {
        company: 'Northline Systems',
        role: 'Junior Software Engineer',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Reduced infrastructure costs by 15% through query optimization and caching strategy implementation using Redis',
          'Led migration of monolithic service to microservices, cutting deployment time from hours to 25 minutes',
          'Owned end-to-end architecture for a service handling 3K+ daily active users with 99.95% uptime',
          'Developed RESTful and GraphQL APIs consumed by web and mobile clients, improving data fetch efficiency by 40%',
          'Implemented comprehensive unit and integration tests achieving 85% code coverage',
          'Collaborated with UX team to build responsive React components serving 15K+ monthly users'
        ]
      },
      {
        company: 'Portland Code Academy',
        role: 'Software Engineering Intern',
        startDate: 'Jun 2022',
        endDate: 'Dec 2022',
        bullets: [
          'Built full-stack web applications using React, Node.js, and PostgreSQL',
          'Participated in code reviews and pair programming sessions with senior engineers',
          'Debugged and resolved 30+ production issues across front-end and back-end systems'
        ]
      }
    ],
    education: [
      {
        school: 'Redgate College of Engineering',
        degree: 'B.S. in Computer Science',
        year: '2023'
      }
    ],
    skills: [
      'Docker',
      'JavaScript',
      'CI/CD',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Python',
      'AWS',
      'GraphQL',
      'React',
      'Git',
      'Redis',
      'Jest',
      'REST APIs',
      'Kubernetes'
    ]
  },
  {
    id: 'resume-02',
    name: 'Theo Kowalski',
    title: 'Software Engineer',
    category: 'Software Engineering',
    seniority: 'Junior',
    contact: {
      email: 'theo.kowalski@example.com',
      phone: '(850) 573-3664',
      location: 'Boston, MA',
      linkedin: 'linkedin.com/in/theokowalski'
    },
    summary: 'Versatile Software Engineer with 7+ years of experience designing and implementing robust backend systems and scalable microservices architectures. Deep expertise in Python, Kubernetes orchestration, and cloud-native application development. Strong advocate for DevOps practices, automated testing, and continuous integration. Proven track record of delivering measurable business impact through technical excellence and effective cross-functional collaboration.',
    experience: [
      {
        company: 'Brightloop Technologies',
        role: 'Software Engineer',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Led migration of monolithic service to microservices, cutting deployment time from hours to 3 minutes using Kubernetes and Docker',
          'Built and shipped 8 customer-facing features using React and Node.js, reducing page load time by 40% through code splitting and lazy loading',
          'Mentored 6 junior engineers and established code-review standards adopted team-wide, improving code quality metrics by 35%',
          'Designed and implemented event-driven architecture using Kafka, handling 500K+ messages daily',
          'Improved API response times by 60% through database indexing and query optimization',
          'Implemented comprehensive monitoring and alerting using Prometheus and Grafana',
          'Collaborated with product managers to translate business requirements into technical specifications'
        ]
      },
      {
        company: 'Vantage Cloud',
        role: 'Junior Software Engineer',
        startDate: 'Jan 2019',
        endDate: 'Dec 2022',
        bullets: [
          'Resolved critical production incidents, improving system reliability score by 15% and reducing MTTR from 4 hours to 45 minutes',
          'Reduced infrastructure costs by 22% through query optimization, caching strategy, and right-sizing EC2 instances',
          'Built and shipped 25 customer-facing features using React and Node.js, reducing page load time by 40%',
          'Implemented automated testing pipeline achieving 80% code coverage across the platform',
          'Participated in on-call rotation, maintaining 99.9% uptime for critical services'
        ]
      }
    ],
    education: [
      {
        school: 'Cascade State University',
        degree: 'B.S. in Software Engineering',
        year: '2019'
      }
    ],
    skills: [
      'AWS',
      'GraphQL',
      'Node.js',
      'TypeScript',
      'JavaScript',
      'System Design',
      'PostgreSQL',
      'React',
      'Kubernetes',
      'Docker',
      'Python',
      'Kafka',
      'Redis',
      'CI/CD',
      'Microservices',
      'REST APIs',
      'MongoDB',
      'Prometheus'
    ]
  },
  {
    id: 'resume-03',
    name: 'Sana Delgado',
    title: 'Senior Software Engineer',
    category: 'Software Engineering',
    seniority: 'Mid',
    contact: {
      email: 'sana.delgado@example.com',
      phone: '(424) 341-9348',
      location: 'Raleigh, NC',
      linkedin: 'linkedin.com/in/sanadelgado'
    },
    summary: 'Senior Software Engineer with 9+ years of experience in software engineering, specializing in docker and aws. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Cobalt Data Labs',
        role: 'Senior Software Engineer',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Led migration of monolithic service to microservices, cutting deployment time from hours to 4 minutes',
          'Reduced infrastructure costs by 20% through query optimization and caching strategy',
          'Automated CI/CD pipeline, decreasing release cycle from weekly to daily deployments'
        ]
      },
      {
        company: 'Meridian Apps',
        role: 'Junior Software Engineer',
        startDate: 'Jan 2019',
        endDate: 'Dec 2022',
        bullets: [
          'Reduced infrastructure costs by 20% through query optimization and caching strategy',
          'Automated CI/CD pipeline, decreasing release cycle from weekly to daily deployments',
          'Owned end-to-end architecture for a service handling 40K+ daily active users'
        ]
      },
      {
        company: 'Fernway Digital',
        role: 'Junior Software Engineer',
        startDate: 'Jan 2017',
        endDate: 'Dec 2019',
        bullets: [
          'Built and shipped 10 customer-facing features using React and Node.js, reducing page load time by 22%',
          'Owned end-to-end architecture for a service handling 3K+ daily active users',
          'Designed REST/GraphQL APIs consumed by 20+ internal and external clients with 99.9% uptime'
        ]
      }
    ],
    education: [
      {
        school: 'Redgate College of Engineering',
        degree: 'M.S. in Computer Science',
        year: '2016'
      }
    ],
    skills: [
      'Node.js',
      'CI/CD',
      'Kubernetes',
      'Docker',
      'GraphQL',
      'TypeScript',
      'React',
      'PostgreSQL',
      'Python'
    ]
  },
  {
    id: 'resume-04',
    name: 'Ethan Castellano',
    title: 'Lead Software Engineer',
    category: 'Software Engineering',
    seniority: 'Senior',
    contact: {
      email: 'ethan.castellano@example.com',
      phone: '(505) 854-9317',
      location: 'San Diego, CA',
      linkedin: 'linkedin.com/in/ethancastellano'
    },
    summary: 'Lead Software Engineer with 5+ years of experience in software engineering, specializing in typescript and ci/cd. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Northline Systems',
        role: 'Lead Software Engineer',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Designed REST/GraphQL APIs consumed by 40+ internal and external clients with 99.9% uptime',
          'Automated CI/CD pipeline, decreasing release cycle from weekly to daily deployments',
          'Led migration of monolithic service to microservices, cutting deployment time from hours to 3 minutes'
        ]
      },
      {
        company: 'Fernway Digital',
        role: 'Software Engineer',
        startDate: 'Jan 2021',
        endDate: 'Dec 2024',
        bullets: [
          'Resolved critical production incidents, improving system reliability score by 12%',
          'Reduced infrastructure costs by 15% through query optimization and caching strategy',
          'Designed REST/GraphQL APIs consumed by 25+ internal and external clients with 99.9% uptime'
        ]
      }
    ],
    education: [
      {
        school: 'Northfield Institute of Technology',
        degree: 'M.S. in Computer Science',
        year: '2020'
      }
    ],
    skills: [
      'Python',
      'CI/CD',
      'AWS',
      'TypeScript',
      'System Design',
      'Node.js',
      'PostgreSQL',
      'Docker',
      'JavaScript'
    ]
  },
  {
    id: 'resume-05',
    name: 'Nadia Nakamura',
    title: 'Engineering Director',
    category: 'Software Engineering',
    seniority: 'Executive',
    contact: {
      email: 'nadia.nakamura@example.com',
      phone: '(260) 434-2104',
      location: 'Austin, TX',
      linkedin: 'linkedin.com/in/nadianakamura'
    },
    summary: 'Engineering Director with 10+ years of experience in software engineering, specializing in system design and ci/cd. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Meridian Apps',
        role: 'Engineering Director',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Built and shipped 12 customer-facing features using React and Node.js, reducing page load time by 12%',
          'Reduced infrastructure costs by 25% through query optimization and caching strategy',
          'Designed REST/GraphQL APIs consumed by 40+ internal and external clients with 99.9% uptime'
        ]
      },
      {
        company: 'Fernway Digital',
        role: 'Senior Software Engineer',
        startDate: 'Jan 2020',
        endDate: 'Dec 2022',
        bullets: [
          'Built and shipped 3 customer-facing features using React and Node.js, reducing page load time by 15%',
          'Led migration of monolithic service to microservices, cutting deployment time from hours to 30 minutes',
          'Reduced infrastructure costs by 35% through query optimization and caching strategy'
        ]
      },
      {
        company: 'Vantage Cloud',
        role: 'Software Engineer',
        startDate: 'Jan 2018',
        endDate: 'Dec 2020',
        bullets: [
          'Designed REST/GraphQL APIs consumed by 15+ internal and external clients with 99.9% uptime',
          'Automated CI/CD pipeline, decreasing release cycle from weekly to daily deployments',
          'Mentored 20 junior engineers and established code-review standards adopted team-wide'
        ]
      },
      {
        company: 'Cobalt Data Labs',
        role: 'Junior Software Engineer',
        startDate: 'Jan 2016',
        endDate: 'Dec 2018',
        bullets: [
          'Mentored 10 junior engineers and established code-review standards adopted team-wide',
          'Automated CI/CD pipeline, decreasing release cycle from weekly to daily deployments',
          'Designed REST/GraphQL APIs consumed by 12+ internal and external clients with 99.9% uptime'
        ]
      }
    ],
    education: [
      {
        school: 'Cascade State University',
        degree: 'B.S. in Computer Science',
        year: '2016'
      }
    ],
    skills: [
      'Kubernetes',
      'TypeScript',
      'Node.js',
      'GraphQL',
      'CI/CD',
      'React',
      'JavaScript',
      'Python',
      'System Design'
    ]
  },
  {
    id: 'resume-06',
    name: 'Derek Bergstrom',
    title: 'Junior Product Designer',
    category: 'Product Design',
    seniority: 'Entry',
    contact: {
      email: 'derek.bergstrom@example.com',
      phone: '(889) 869-2612',
      location: 'Austin, TX',
      linkedin: 'linkedin.com/in/derekbergstrom'
    },
    summary: 'Junior Product Designer with 3+ years of experience in product design, specializing in usability testing and figma. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Studio Halcyon',
        role: 'Junior Product Designer',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Partnered with PM and engineering to ship 12 major features from concept to launch',
          'Ran 15+ user interviews and usability tests to inform quarterly product roadmap',
          'Established accessibility guidelines, bringing product to WCAG 2.1 AA compliance'
        ]
      }
    ],
    education: [
      {
        school: 'Overlook College of Fine Arts',
        degree: 'B.F.A. in Interaction Design',
        year: '2022'
      }
    ],
    skills: [
      'Usability Testing',
      'Design Systems',
      'Accessibility',
      'Adobe Creative Suite',
      'Interaction Design',
      'User Research',
      'Figma',
      'Prototyping',
      'Wireframing'
    ]
  },
  {
    id: 'resume-07',
    name: 'Kai Abernathy',
    title: 'Product Designer',
    category: 'Product Design',
    seniority: 'Junior',
    contact: {
      email: 'kai.abernathy@example.com',
      phone: '(492) 633-8973',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/kaiabernathy'
    },
    summary: 'Product Designer with 4+ years of experience in product design, specializing in wireframing and usability testing. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Beacon Product Group',
        role: 'Product Designer',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Partnered with PM and engineering to ship 12 major features from concept to launch',
          'Led design system overhaul adopted across 10 product teams, cutting design debt significantly',
          'Created interactive prototypes in Figma that reduced dev handoff time by 30%'
        ]
      },
      {
        company: 'Studio Halcyon',
        role: 'Junior Product Designer',
        startDate: 'Jan 2022',
        endDate: 'Dec 2024',
        bullets: [
          'Led design system overhaul adopted across 3 product teams, cutting design debt significantly',
          'Partnered with PM and engineering to ship 25 major features from concept to launch',
          'Created interactive prototypes in Figma that reduced dev handoff time by 15%'
        ]
      }
    ],
    education: [
      {
        school: 'Marlow School of Design',
        degree: 'B.F.A. in Interaction Design',
        year: '2021'
      }
    ],
    skills: [
      'Design Systems',
      'Prototyping',
      'Adobe Creative Suite',
      'Accessibility',
      'Interaction Design',
      'User Research',
      'Wireframing',
      'Figma',
      'Usability Testing'
    ]
  },
  {
    id: 'resume-08',
    name: 'Nadia Renner',
    title: 'Senior Product Designer',
    category: 'Product Design',
    seniority: 'Mid',
    contact: {
      email: 'nadia.renner@example.com',
      phone: '(669) 836-2638',
      location: 'Seattle, WA',
      linkedin: 'linkedin.com/in/nadiarenner'
    },
    summary: 'Senior Product Designer with 9+ years of experience in product design, specializing in user research and figma. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Formwell Design Co.',
        role: 'Senior Product Designer',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Redesigned core onboarding flow, increasing activation rate by 12%',
          'Established accessibility guidelines, bringing product to WCAG 2.1 AA compliance',
          'Ran 15+ user interviews and usability tests to inform quarterly product roadmap'
        ]
      },
      {
        company: 'Studio Halcyon',
        role: 'Junior Product Designer',
        startDate: 'Jan 2020',
        endDate: 'Dec 2022',
        bullets: [
          'Redesigned core onboarding flow, increasing activation rate by 15%',
          'Created interactive prototypes in Figma that reduced dev handoff time by 15%',
          'Drove A/B tests that improved checkout conversion by 20%'
        ]
      },
      {
        company: 'Nimbus UX',
        role: 'Junior Product Designer',
        startDate: 'Jan 2017',
        endDate: 'Dec 2020',
        bullets: [
          'Led design system overhaul adopted across 20 product teams, cutting design debt significantly',
          'Created interactive prototypes in Figma that reduced dev handoff time by 40%',
          'Drove A/B tests that improved checkout conversion by 28%'
        ]
      }
    ],
    education: [
      {
        school: 'Overlook College of Fine Arts',
        degree: 'B.F.A. in Interaction Design',
        year: '2016'
      }
    ],
    skills: [
      'Adobe Creative Suite',
      'Interaction Design',
      'Prototyping',
      'User Research',
      'Accessibility',
      'Usability Testing',
      'Design Systems',
      'Wireframing',
      'Figma'
    ]
  },
  {
    id: 'resume-09',
    name: 'Yuki Delgado',
    title: 'Lead Product Designer',
    category: 'Product Design',
    seniority: 'Senior',
    contact: {
      email: 'yuki.delgado@example.com',
      phone: '(849) 633-5533',
      location: 'Austin, TX',
      linkedin: 'linkedin.com/in/yukidelgado'
    },
    summary: 'Lead Product Designer with 6+ years of experience in product design, specializing in figma and user research. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Nimbus UX',
        role: 'Lead Product Designer',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Established accessibility guidelines, bringing product to WCAG 2.1 AA compliance',
          'Redesigned core onboarding flow, increasing activation rate by 30%',
          'Led design system overhaul adopted across 15 product teams, cutting design debt significantly'
        ]
      },
      {
        company: 'Beacon Product Group',
        role: 'Product Designer',
        startDate: 'Jan 2020',
        endDate: 'Dec 2024',
        bullets: [
          'Redesigned core onboarding flow, increasing activation rate by 45%',
          'Established accessibility guidelines, bringing product to WCAG 2.1 AA compliance',
          'Created interactive prototypes in Figma that reduced dev handoff time by 15%'
        ]
      }
    ],
    education: [
      {
        school: 'Overlook College of Fine Arts',
        degree: 'B.F.A. in Interaction Design',
        year: '2019'
      }
    ],
    skills: [
      'User Research',
      'Prototyping',
      'Usability Testing',
      'Accessibility',
      'Wireframing',
      'Adobe Creative Suite',
      'Interaction Design',
      'Design Systems',
      'Figma'
    ]
  },
  {
    id: 'resume-10',
    name: 'Ava Bergstrom',
    title: 'Head of Design',
    category: 'Product Design',
    seniority: 'Executive',
    contact: {
      email: 'ava.bergstrom@example.com',
      phone: '(558) 512-4728',
      location: 'Denver, CO',
      linkedin: 'linkedin.com/in/avabergstrom'
    },
    summary: 'Head of Design with 14+ years of experience in product design, specializing in design systems and usability testing. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Origami Labs',
        role: 'Head of Design',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Drove A/B tests that improved checkout conversion by 35%',
          'Created interactive prototypes in Figma that reduced dev handoff time by 15%',
          'Established accessibility guidelines, bringing product to WCAG 2.1 AA compliance'
        ]
      },
      {
        company: 'Formwell Design Co.',
        role: 'Senior Product Designer',
        startDate: 'Jan 2018',
        endDate: 'Dec 2022',
        bullets: [
          'Redesigned core onboarding flow, increasing activation rate by 35%',
          'Mentored 4 junior designers through structured critique and pairing sessions',
          'Ran 4+ user interviews and usability tests to inform quarterly product roadmap'
        ]
      },
      {
        company: 'Beacon Product Group',
        role: 'Product Designer',
        startDate: 'Jan 2015',
        endDate: 'Dec 2018',
        bullets: [
          'Established accessibility guidelines, bringing product to WCAG 2.1 AA compliance',
          'Mentored 25 junior designers through structured critique and pairing sessions',
          'Redesigned core onboarding flow, increasing activation rate by 15%'
        ]
      },
      {
        company: 'Clearwater Digital',
        role: 'Junior Product Designer',
        startDate: 'Jan 2012',
        endDate: 'Dec 2015',
        bullets: [
          'Mentored 4 junior designers through structured critique and pairing sessions',
          'Created interactive prototypes in Figma that reduced dev handoff time by 18%',
          'Established accessibility guidelines, bringing product to WCAG 2.1 AA compliance'
        ]
      }
    ],
    education: [
      {
        school: 'Overlook College of Fine Arts',
        degree: 'B.A. in Graphic Design',
        year: '2012'
      }
    ],
    skills: [
      'Prototyping',
      'Interaction Design',
      'Accessibility',
      'Design Systems',
      'User Research',
      'Adobe Creative Suite',
      'Figma',
      'Usability Testing',
      'Wireframing'
    ]
  },
  {
    id: 'resume-11',
    name: 'Liam Winslow',
    title: 'Marketing Coordinator',
    category: 'Marketing',
    seniority: 'Entry',
    contact: {
      email: 'liam.winslow@example.com',
      phone: '(820) 723-2894',
      location: 'Portland, OR',
      linkedin: 'linkedin.com/in/liamwinslow'
    },
    summary: 'Marketing Coordinator with 2+ years of experience in marketing, specializing in brand strategy and hubspot. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Harborlight Media',
        role: 'Marketing Coordinator',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Increased organic traffic by 22% through SEO overhaul and content strategy',
          'Managed $80K annual marketing budget across paid, organic, and partnership channels',
          'Launched integrated campaign that generated 15K+ qualified leads in one quarter'
        ]
      }
    ],
    education: [
      {
        school: 'Ridgeway University',
        degree: 'B.S. in Communications',
        year: '2024'
      }
    ],
    skills: [
      'Copywriting',
      'Brand Strategy',
      'SEO',
      'HubSpot',
      'Google Analytics',
      'Content Strategy',
      'Email Marketing',
      'Paid Media',
      'A/B Testing'
    ]
  },
  {
    id: 'resume-12',
    name: 'Toby Quintero',
    title: 'Marketing Manager',
    category: 'Marketing',
    seniority: 'Junior',
    contact: {
      email: 'toby.quintero@example.com',
      phone: '(830) 782-5930',
      location: 'Portland, OR',
      linkedin: 'linkedin.com/in/tobyquintero'
    },
    summary: 'Marketing Manager with 5+ years of experience in marketing, specializing in hubspot and google analytics. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Harborlight Media',
        role: 'Marketing Manager',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Launched product go-to-market plan resulting in 40% increase in first-quarter sales',
          'Launched integrated campaign that generated 25K+ qualified leads in one quarter',
          'Built and led a team of 5 marketers across content, paid media, and design'
        ]
      },
      {
        company: 'Verdant Marketing Group',
        role: 'Marketing Coordinator',
        startDate: 'Jan 2021',
        endDate: 'Dec 2024',
        bullets: [
          'Grew email subscriber base by 25% through content and segmentation strategy',
          'Increased organic traffic by 15% through SEO overhaul and content strategy',
          'Managed $300K annual marketing budget across paid, organic, and partnership channels'
        ]
      }
    ],
    education: [
      {
        school: 'Ridgeway University',
        degree: 'M.B.A.',
        year: '2021'
      }
    ],
    skills: [
      'Copywriting',
      'Email Marketing',
      'Brand Strategy',
      'Paid Media',
      'Google Analytics',
      'HubSpot',
      'A/B Testing',
      'Content Strategy',
      'SEO'
    ]
  },
  {
    id: 'resume-13',
    name: 'Diego Haas',
    title: 'Senior Marketing Manager',
    category: 'Marketing',
    seniority: 'Mid',
    contact: {
      email: 'diego.haas@example.com',
      phone: '(968) 988-2746',
      location: 'Portland, OR',
      linkedin: 'linkedin.com/in/diegohaas'
    },
    summary: 'Senior Marketing Manager with 10+ years of experience in marketing, specializing in google analytics and seo. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Bluecrest Brands',
        role: 'Senior Marketing Manager',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Launched product go-to-market plan resulting in 20% increase in first-quarter sales',
          'Optimized paid acquisition funnel, lowering CAC by 30% while scaling spend',
          'Built and led a team of 12 marketers across content, paid media, and design'
        ]
      },
      {
        company: 'Verdant Marketing Group',
        role: 'Marketing Coordinator',
        startDate: 'Jan 2020',
        endDate: 'Dec 2024',
        bullets: [
          'Led rebrand initiative that improved brand recall by 18% per post-launch survey',
          'Built and led a team of 25 marketers across content, paid media, and design',
          'Optimized paid acquisition funnel, lowering CAC by 35% while scaling spend'
        ]
      },
      {
        company: 'Lumen Growth Co.',
        role: 'Marketing Coordinator',
        startDate: 'Jan 2016',
        endDate: 'Dec 2020',
        bullets: [
          'Increased organic traffic by 22% through SEO overhaul and content strategy',
          'Launched integrated campaign that generated 5K+ qualified leads in one quarter',
          'Grew email subscriber base by 12% through content and segmentation strategy'
        ]
      }
    ],
    education: [
      {
        school: 'Ridgeway University',
        degree: 'B.A. in Marketing',
        year: '2015'
      }
    ],
    skills: [
      'SEO',
      'Paid Media',
      'A/B Testing',
      'Email Marketing',
      'Copywriting',
      'HubSpot',
      'Content Strategy',
      'Brand Strategy',
      'Google Analytics'
    ]
  },
  {
    id: 'resume-14',
    name: 'Rhea Adeyemi',
    title: 'Marketing Director',
    category: 'Marketing',
    seniority: 'Senior',
    contact: {
      email: 'rhea.adeyemi@example.com',
      phone: '(478) 543-6238',
      location: 'Minneapolis, MN',
      linkedin: 'linkedin.com/in/rheaadeyemi'
    },
    summary: 'Marketing Director with 7+ years of experience in marketing, specializing in email marketing and paid media. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Redstone Digital',
        role: 'Marketing Director',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Launched integrated campaign that generated 3K+ qualified leads in one quarter',
          'Built and led a team of 4 marketers across content, paid media, and design',
          'Grew email subscriber base by 35% through content and segmentation strategy'
        ]
      },
      {
        company: 'Lumen Growth Co.',
        role: 'Marketing Manager',
        startDate: 'Jan 2019',
        endDate: 'Dec 2023',
        bullets: [
          'Increased organic traffic by 35% through SEO overhaul and content strategy',
          'Launched product go-to-market plan resulting in 10% increase in first-quarter sales',
          'Led rebrand initiative that improved brand recall by 18% per post-launch survey'
        ]
      }
    ],
    education: [
      {
        school: 'Ashford College of Business',
        degree: 'M.B.A.',
        year: '2018'
      }
    ],
    skills: [
      'A/B Testing',
      'Copywriting',
      'Google Analytics',
      'Content Strategy',
      'HubSpot',
      'Paid Media',
      'Email Marketing',
      'SEO',
      'Brand Strategy'
    ]
  },
  {
    id: 'resume-15',
    name: 'Ethan Kessler',
    title: 'VP of Marketing',
    category: 'Marketing',
    seniority: 'Executive',
    contact: {
      email: 'ethan.kessler@example.com',
      phone: '(466) 588-6363',
      location: 'Denver, CO',
      linkedin: 'linkedin.com/in/ethankessler'
    },
    summary: 'VP of Marketing with 8+ years of experience in marketing, specializing in google analytics and seo. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Harborlight Media',
        role: 'VP of Marketing',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Led rebrand initiative that improved brand recall by 25% per post-launch survey',
          'Launched integrated campaign that generated 15K+ qualified leads in one quarter',
          'Optimized paid acquisition funnel, lowering CAC by 12% while scaling spend'
        ]
      },
      {
        company: 'Redstone Digital',
        role: 'Senior Marketing Manager',
        startDate: 'Jan 2022',
        endDate: 'Dec 2024',
        bullets: [
          'Launched product go-to-market plan resulting in 30% increase in first-quarter sales',
          'Led rebrand initiative that improved brand recall by 40% per post-launch survey',
          'Built and led a team of 10 marketers across content, paid media, and design'
        ]
      },
      {
        company: 'Pinegrove Agency',
        role: 'Marketing Manager',
        startDate: 'Jan 2020',
        endDate: 'Dec 2022',
        bullets: [
          'Increased organic traffic by 35% through SEO overhaul and content strategy',
          'Managed $300K annual marketing budget across paid, organic, and partnership channels',
          'Led rebrand initiative that improved brand recall by 40% per post-launch survey'
        ]
      },
      {
        company: 'Verdant Marketing Group',
        role: 'Marketing Coordinator',
        startDate: 'Jan 2018',
        endDate: 'Dec 2020',
        bullets: [
          'Optimized paid acquisition funnel, lowering CAC by 30% while scaling spend',
          'Grew email subscriber base by 28% through content and segmentation strategy',
          'Managed $80K annual marketing budget across paid, organic, and partnership channels'
        ]
      }
    ],
    education: [
      {
        school: 'Greymont University',
        degree: 'B.S. in Communications',
        year: '2017'
      }
    ],
    skills: [
      'HubSpot',
      'Google Analytics',
      'Copywriting',
      'Paid Media',
      'Content Strategy',
      'SEO',
      'Email Marketing',
      'Brand Strategy',
      'A/B Testing'
    ]
  },
  {
    id: 'resume-16',
    name: 'Dev Alvarado',
    title: 'Junior Data Analyst',
    category: 'Data Analysis',
    seniority: 'Entry',
    contact: {
      email: 'dev.alvarado@example.com',
      phone: '(885) 317-4571',
      location: 'Raleigh, NC',
      linkedin: 'linkedin.com/in/devalvarado'
    },
    summary: 'Junior Data Analyst with 2+ years of experience in data analysis, specializing in tableau and a/b testing. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Vector Insights',
        role: 'Junior Data Analyst',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Developed forecasting model that improved inventory accuracy by 15%',
          'Cleaned and modeled datasets of 12M+ rows for churn-prediction analysis',
          'Partnered with product team to design and analyze 30+ A/B tests'
        ]
      }
    ],
    education: [
      {
        school: 'Silverlake Institute of Analytics',
        degree: 'B.S. in Statistics',
        year: '2024'
      }
    ],
    skills: [
      'SQL',
      'Power BI',
      'Python',
      'A/B Testing',
      'Data Modeling',
      'R',
      'Excel',
      'Tableau',
      'Statistics'
    ]
  },
  {
    id: 'resume-17',
    name: 'Lola Marsh',
    title: 'Data Analyst',
    category: 'Data Analysis',
    seniority: 'Junior',
    contact: {
      email: 'lola.marsh@example.com',
      phone: '(308) 643-6934',
      location: 'Raleigh, NC',
      linkedin: 'linkedin.com/in/lolamarsh'
    },
    summary: 'Data Analyst with 8+ years of experience in data analysis, specializing in statistics and a/b testing. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Vector Insights',
        role: 'Data Analyst',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Analyzed customer data to identify a segment driving 15% of revenue, informing retention strategy',
          'Cleaned and modeled datasets of 20M+ rows for churn-prediction analysis',
          'Mentored 6 junior analysts on SQL best practices and data visualization'
        ]
      },
      {
        company: 'Corestream Data',
        role: 'Junior Data Analyst',
        startDate: 'Jan 2018',
        endDate: 'Dec 2022',
        bullets: [
          'Cleaned and modeled datasets of 5M+ rows for churn-prediction analysis',
          'Partnered with product team to design and analyze 20+ A/B tests',
          'Presented quarterly insights to executive team, directly informing budget allocation'
        ]
      }
    ],
    education: [
      {
        school: 'Braeburn College',
        degree: 'B.S. in Statistics',
        year: '2018'
      }
    ],
    skills: [
      'R',
      'Python',
      'Statistics',
      'Data Modeling',
      'SQL',
      'Tableau',
      'Excel',
      'A/B Testing',
      'Power BI'
    ]
  },
  {
    id: 'resume-18',
    name: 'Adrian Nakamura',
    title: 'Senior Data Analyst',
    category: 'Data Analysis',
    seniority: 'Mid',
    contact: {
      email: 'adrian.nakamura@example.com',
      phone: '(217) 295-5820',
      location: 'Denver, CO',
      linkedin: 'linkedin.com/in/adriannakamura'
    },
    summary: 'Senior Data Analyst with 10+ years of experience in data analysis, specializing in a/b testing and a/b testing. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Northbeam Metrics',
        role: 'Senior Data Analyst',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Mentored 30 junior analysts on SQL best practices and data visualization',
          'Partnered with product team to design and analyze 6+ A/B tests',
          'Cleaned and modeled datasets of 5M+ rows for churn-prediction analysis'
        ]
      },
      {
        company: 'Corestream Data',
        role: 'Junior Data Analyst',
        startDate: 'Jan 2019',
        endDate: 'Dec 2022',
        bullets: [
          'Mentored 20 junior analysts on SQL best practices and data visualization',
          'Analyzed customer data to identify a segment driving 28% of revenue, informing retention strategy',
          'Partnered with product team to design and analyze 8+ A/B tests'
        ]
      },
      {
        company: 'Vector Insights',
        role: 'Junior Data Analyst',
        startDate: 'Jan 2016',
        endDate: 'Dec 2019',
        bullets: [
          'Presented quarterly insights to executive team, directly informing budget allocation',
          'Analyzed customer data to identify a segment driving 22% of revenue, informing retention strategy',
          'Partnered with product team to design and analyze 8+ A/B tests'
        ]
      }
    ],
    education: [
      {
        school: 'Thornfield State University',
        degree: 'M.S. in Applied Analytics',
        year: '2016'
      }
    ],
    skills: [
      'R',
      'SQL',
      'Data Modeling',
      'Python',
      'A/B Testing',
      'Power BI',
      'Tableau',
      'Excel',
      'Statistics'
    ]
  },
  {
    id: 'resume-19',
    name: 'Kai Yamada',
    title: 'Lead Data Analyst',
    category: 'Data Analysis',
    seniority: 'Senior',
    contact: {
      email: 'kai.yamada@example.com',
      phone: '(509) 214-9751',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/kaiyamada'
    },
    summary: 'Lead Data Analyst with 8+ years of experience in data analysis, specializing in power bi and tableau. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Corestream Data',
        role: 'Lead Data Analyst',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Presented quarterly insights to executive team, directly informing budget allocation',
          'Partnered with product team to design and analyze 10+ A/B tests',
          'Developed forecasting model that improved inventory accuracy by 25%'
        ]
      },
      {
        company: 'Vector Insights',
        role: 'Data Analyst',
        startDate: 'Jan 2018',
        endDate: 'Dec 2022',
        bullets: [
          'Mentored 6 junior analysts on SQL best practices and data visualization',
          'Wrote SQL queries and Python scripts to reduce manual reporting time by 20%',
          'Cleaned and modeled datasets of 8M+ rows for churn-prediction analysis'
        ]
      }
    ],
    education: [
      {
        school: 'Braeburn College',
        degree: 'B.S. in Statistics',
        year: '2018'
      }
    ],
    skills: [
      'Data Modeling',
      'Tableau',
      'Python',
      'Statistics',
      'Excel',
      'A/B Testing',
      'R',
      'Power BI',
      'SQL'
    ]
  },
  {
    id: 'resume-20',
    name: 'Miles Okafor',
    title: 'Analytics Manager',
    category: 'Data Analysis',
    seniority: 'Executive',
    contact: {
      email: 'miles.okafor@example.com',
      phone: '(445) 377-2229',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/milesokafor'
    },
    summary: 'Analytics Manager with 12+ years of experience in data analysis, specializing in python and tableau. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Lattice Analytics',
        role: 'Analytics Manager',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Mentored 20 junior analysts on SQL best practices and data visualization',
          'Built 12 automated dashboards in Tableau tracking key business KPIs for leadership',
          'Cleaned and modeled datasets of 12M+ rows for churn-prediction analysis'
        ]
      },
      {
        company: 'Clearview Analytics',
        role: 'Senior Data Analyst',
        startDate: 'Jan 2022',
        endDate: 'Dec 2024',
        bullets: [
          'Built 3 automated dashboards in Tableau tracking key business KPIs for leadership',
          'Wrote SQL queries and Python scripts to reduce manual reporting time by 30%',
          'Partnered with product team to design and analyze 3+ A/B tests'
        ]
      },
      {
        company: 'Vector Insights',
        role: 'Data Analyst',
        startDate: 'Jan 2018',
        endDate: 'Dec 2022',
        bullets: [
          'Built 40 automated dashboards in Tableau tracking key business KPIs for leadership',
          'Analyzed customer data to identify a segment driving 15% of revenue, informing retention strategy',
          'Cleaned and modeled datasets of 5M+ rows for churn-prediction analysis'
        ]
      },
      {
        company: 'Northbeam Metrics',
        role: 'Junior Data Analyst',
        startDate: 'Jan 2014',
        endDate: 'Dec 2018',
        bullets: [
          'Cleaned and modeled datasets of 40M+ rows for churn-prediction analysis',
          'Developed forecasting model that improved inventory accuracy by 35%',
          'Mentored 10 junior analysts on SQL best practices and data visualization'
        ]
      }
    ],
    education: [
      {
        school: 'Silverlake Institute of Analytics',
        degree: 'B.S. in Data Science',
        year: '2014'
      }
    ],
    skills: [
      'A/B Testing',
      'R',
      'Statistics',
      'Data Modeling',
      'Excel',
      'Tableau',
      'Power BI',
      'SQL',
      'Python'
    ]
  },
  {
    id: 'resume-21',
    name: 'Ava Grimaldi',
    title: 'Business Analyst',
    category: 'Business Consulting',
    seniority: 'Entry',
    contact: {
      email: 'ava.grimaldi@example.com',
      phone: '(345) 273-1977',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/avagrimaldi'
    },
    summary: 'Business Analyst with 3+ years of experience in business consulting, specializing in financial modeling and stakeholder management. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Cartwright Strategy Group',
        role: 'Business Analyst',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Mentored 5 junior consultants and led onboarding curriculum design',
          'Developed strategic roadmap adopted by client\'s executive leadership team',
          'Led client engagement resulting in $3000K in identified annual cost savings'
        ]
      }
    ],
    education: [
      {
        school: 'Castlewood University',
        degree: 'M.B.A.',
        year: '2023'
      }
    ],
    skills: [
      'Strategy',
      'PowerPoint',
      'Financial Modeling',
      'Stakeholder Management',
      'Process Improvement',
      'Change Management',
      'Market Analysis'
    ]
  },
  {
    id: 'resume-22',
    name: 'Piper Sato',
    title: 'Consultant',
    category: 'Business Consulting',
    seniority: 'Junior',
    contact: {
      email: 'piper.sato@example.com',
      phone: '(484) 385-8141',
      location: 'Raleigh, NC',
      linkedin: 'linkedin.com/in/pipersato'
    },
    summary: 'Consultant with 6+ years of experience in business consulting, specializing in powerpoint and process improvement. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Marlbank Consulting',
        role: 'Consultant',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Managed cross-functional team of 6 on a supply-chain optimization project',
          'Conducted market analysis across 6 regions to guide client expansion strategy',
          'Built financial models supporting a $15M investment decision'
        ]
      },
      {
        company: 'Wren & Holt Advisory',
        role: 'Business Analyst',
        startDate: 'Jan 2020',
        endDate: 'Dec 2023',
        bullets: [
          'Managed cross-functional team of 10 on a supply-chain optimization project',
          'Facilitated workshops with C-suite stakeholders to align on transformation priorities',
          'Led client engagement resulting in $200K in identified annual cost savings'
        ]
      }
    ],
    education: [
      {
        school: 'Elmsworth University',
        degree: 'M.B.A.',
        year: '2020'
      }
    ],
    skills: [
      'Financial Modeling',
      'PowerPoint',
      'Market Analysis',
      'Strategy',
      'Stakeholder Management',
      'Change Management',
      'Process Improvement'
    ]
  },
  {
    id: 'resume-23',
    name: 'Ethan Kim',
    title: 'Senior Consultant',
    category: 'Business Consulting',
    seniority: 'Mid',
    contact: {
      email: 'ethan.kim@example.com',
      phone: '(229) 845-4920',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/ethankim'
    },
    summary: 'Senior Consultant with 10+ years of experience in business consulting, specializing in process improvement and strategy. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Wren & Holt Advisory',
        role: 'Senior Consultant',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Managed cross-functional team of 8 on a supply-chain optimization project',
          'Improved client operational efficiency by 30% through process redesign',
          'Mentored 6 junior consultants and led onboarding curriculum design'
        ]
      },
      {
        company: 'Cartwright Strategy Group',
        role: 'Business Analyst',
        startDate: 'Jan 2020',
        endDate: 'Dec 2023',
        bullets: [
          'Led client engagement resulting in $800K in identified annual cost savings',
          'Conducted market analysis across 8 regions to guide client expansion strategy',
          'Mentored 40 junior consultants and led onboarding curriculum design'
        ]
      },
      {
        company: 'Deltapoint Consulting',
        role: 'Business Analyst',
        startDate: 'Jan 2016',
        endDate: 'Dec 2020',
        bullets: [
          'Led client engagement resulting in $1200K in identified annual cost savings',
          'Built financial models supporting a $2M investment decision',
          'Facilitated workshops with C-suite stakeholders to align on transformation priorities'
        ]
      }
    ],
    education: [
      {
        school: 'Elmsworth University',
        degree: 'M.B.A.',
        year: '2015'
      }
    ],
    skills: [
      'Market Analysis',
      'Process Improvement',
      'PowerPoint',
      'Strategy',
      'Change Management',
      'Financial Modeling',
      'Stakeholder Management'
    ]
  },
  {
    id: 'resume-24',
    name: 'Julian Paredes',
    title: 'Engagement Manager',
    category: 'Business Consulting',
    seniority: 'Senior',
    contact: {
      email: 'julian.paredes@example.com',
      phone: '(505) 801-9022',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/julianparedes'
    },
    summary: 'Engagement Manager with 6+ years of experience in business consulting, specializing in stakeholder management and powerpoint. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Ashgrove Partners',
        role: 'Engagement Manager',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Conducted market analysis across 12 regions to guide client expansion strategy',
          'Improved client operational efficiency by 18% through process redesign',
          'Led client engagement resulting in $1200K in identified annual cost savings'
        ]
      },
      {
        company: 'Cartwright Strategy Group',
        role: 'Consultant',
        startDate: 'Jan 2020',
        endDate: 'Dec 2024',
        bullets: [
          'Facilitated workshops with C-suite stakeholders to align on transformation priorities',
          'Conducted market analysis across 12 regions to guide client expansion strategy',
          'Improved client operational efficiency by 28% through process redesign'
        ]
      }
    ],
    education: [
      {
        school: 'Brackenridge College',
        degree: 'B.A. in Economics',
        year: '2019'
      }
    ],
    skills: [
      'Financial Modeling',
      'Market Analysis',
      'PowerPoint',
      'Change Management',
      'Strategy',
      'Process Improvement',
      'Stakeholder Management'
    ]
  },
  {
    id: 'resume-25',
    name: 'Tara Osei',
    title: 'Principal Consultant',
    category: 'Business Consulting',
    seniority: 'Executive',
    contact: {
      email: 'tara.osei@example.com',
      phone: '(699) 754-1588',
      location: 'San Diego, CA',
      linkedin: 'linkedin.com/in/taraosei'
    },
    summary: 'Principal Consultant with 11+ years of experience in business consulting, specializing in powerpoint and change management. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Cartwright Strategy Group',
        role: 'Principal Consultant',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Built financial models supporting a $30M investment decision',
          'Improved client operational efficiency by 28% through process redesign',
          'Managed cross-functional team of 5 on a supply-chain optimization project'
        ]
      },
      {
        company: 'Wren & Holt Advisory',
        role: 'Senior Consultant',
        startDate: 'Jan 2021',
        endDate: 'Dec 2023',
        bullets: [
          'Built financial models supporting a $30M investment decision',
          'Mentored 10 junior consultants and led onboarding curriculum design',
          'Conducted market analysis across 40 regions to guide client expansion strategy'
        ]
      },
      {
        company: 'Deltapoint Consulting',
        role: 'Consultant',
        startDate: 'Jan 2019',
        endDate: 'Dec 2021',
        bullets: [
          'Mentored 15 junior consultants and led onboarding curriculum design',
          'Led client engagement resulting in $800K in identified annual cost savings',
          'Managed cross-functional team of 12 on a supply-chain optimization project'
        ]
      },
      {
        company: 'Marlbank Consulting',
        role: 'Business Analyst',
        startDate: 'Jan 2015',
        endDate: 'Dec 2019',
        bullets: [
          'Mentored 4 junior consultants and led onboarding curriculum design',
          'Led client engagement resulting in $2500K in identified annual cost savings',
          'Built financial models supporting a $3M investment decision'
        ]
      }
    ],
    education: [
      {
        school: 'Brackenridge College',
        degree: 'M.B.A.',
        year: '2014'
      }
    ],
    skills: [
      'Change Management',
      'Stakeholder Management',
      'PowerPoint',
      'Process Improvement',
      'Market Analysis',
      'Strategy',
      'Financial Modeling'
    ]
  },
  {
    id: 'resume-26',
    name: 'Priya Patel',
    title: 'Sales Development Rep',
    category: 'Sales',
    seniority: 'Entry',
    contact: {
      email: 'priya.patel@example.com',
      phone: '(743) 621-3950',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/priyapatel'
    },
    summary: 'Sales Development Rep with 1+ years of experience in sales, specializing in negotiation and negotiation. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Corvus Commerce',
        role: 'Sales Development Rep',
        startDate: 'Jan 2025',
        endDate: 'Present',
        bullets: [
          'Built and managed pipeline of 40+ enterprise accounts worth $40M in ARR',
          'Trained and onboarded 30 new sales reps, reducing ramp time by 15%',
          'Exceeded annual sales quota by 18%, ranking top 12 of team'
        ]
      }
    ],
    education: [
      {
        school: 'Camberwell College of Business',
        degree: 'B.S. in Marketing',
        year: '2024'
      }
    ],
    skills: [
      'Forecasting',
      'Pipeline Management',
      'Salesforce',
      'Account Management',
      'Negotiation',
      'Cold Outreach',
      'CRM'
    ]
  },
  {
    id: 'resume-27',
    name: 'Aiden Whitfield',
    title: 'Account Executive',
    category: 'Sales',
    seniority: 'Junior',
    contact: {
      email: 'aiden.whitfield@example.com',
      phone: '(309) 442-7248',
      location: 'San Diego, CA',
      linkedin: 'linkedin.com/in/aidenwhitfield'
    },
    summary: 'Account Executive with 7+ years of experience in sales, specializing in crm and cold outreach. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Vantex Enterprise',
        role: 'Account Executive',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Trained and onboarded 4 new sales reps, reducing ramp time by 20%',
          'Led regional sales team of 12, growing territory revenue by 45% year over year',
          'Developed outbound strategy that increased qualified meetings by 30%'
        ]
      },
      {
        company: 'Anchorpoint Systems',
        role: 'Sales Development Rep',
        startDate: 'Jan 2019',
        endDate: 'Dec 2022',
        bullets: [
          'Exceeded annual sales quota by 45%, ranking top 6 of team',
          'Negotiated renewal contracts maintaining 18% net retention rate',
          'Trained and onboarded 3 new sales reps, reducing ramp time by 30%'
        ]
      }
    ],
    education: [
      {
        school: 'Wexford University',
        degree: 'B.S. in Marketing',
        year: '2018'
      }
    ],
    skills: [
      'Pipeline Management',
      'Account Management',
      'CRM',
      'Cold Outreach',
      'Forecasting',
      'Negotiation',
      'Salesforce'
    ]
  },
  {
    id: 'resume-28',
    name: 'Sana Quintero',
    title: 'Senior Account Executive',
    category: 'Sales',
    seniority: 'Mid',
    contact: {
      email: 'sana.quintero@example.com',
      phone: '(752) 574-9697',
      location: 'Minneapolis, MN',
      linkedin: 'linkedin.com/in/sanaquintero'
    },
    summary: 'Senior Account Executive with 11+ years of experience in sales, specializing in negotiation and crm. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Corvus Commerce',
        role: 'Senior Account Executive',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Negotiated renewal contracts maintaining 45% net retention rate',
          'Closed largest deal in company history at $4000K annual contract value',
          'Exceeded annual sales quota by 30%, ranking top 20 of team'
        ]
      },
      {
        company: 'Vantex Enterprise',
        role: 'Sales Development Rep',
        startDate: 'Jan 2019',
        endDate: 'Dec 2022',
        bullets: [
          'Trained and onboarded 5 new sales reps, reducing ramp time by 45%',
          'Developed outbound strategy that increased qualified meetings by 40%',
          'Closed largest deal in company history at $600K annual contract value'
        ]
      },
      {
        company: 'Ridgeline Sales Group',
        role: 'Sales Development Rep',
        startDate: 'Jan 2015',
        endDate: 'Dec 2019',
        bullets: [
          'Closed largest deal in company history at $2500K annual contract value',
          'Managed full sales cycle from prospecting to close for mid-market accounts',
          'Exceeded annual sales quota by 30%, ranking top 40 of team'
        ]
      }
    ],
    education: [
      {
        school: 'Wexford University',
        degree: 'B.A. in Business',
        year: '2014'
      }
    ],
    skills: [
      'Salesforce',
      'Account Management',
      'Pipeline Management',
      'Negotiation',
      'CRM',
      'Cold Outreach',
      'Forecasting'
    ]
  },
  {
    id: 'resume-29',
    name: 'Rosa Kowalski',
    title: 'Sales Manager',
    category: 'Sales',
    seniority: 'Senior',
    contact: {
      email: 'rosa.kowalski@example.com',
      phone: '(225) 834-6374',
      location: 'San Diego, CA',
      linkedin: 'linkedin.com/in/rosakowalski'
    },
    summary: 'Sales Manager with 7+ years of experience in sales, specializing in negotiation and cold outreach. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Brightpath Solutions',
        role: 'Sales Manager',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Developed outbound strategy that increased qualified meetings by 15%',
          'Managed full sales cycle from prospecting to close for mid-market accounts',
          'Closed largest deal in company history at $400K annual contract value'
        ]
      },
      {
        company: 'Corvus Commerce',
        role: 'Account Executive',
        startDate: 'Jan 2019',
        endDate: 'Dec 2023',
        bullets: [
          'Negotiated renewal contracts maintaining 15% net retention rate',
          'Led regional sales team of 40, growing territory revenue by 28% year over year',
          'Developed outbound strategy that increased qualified meetings by 22%'
        ]
      }
    ],
    education: [
      {
        school: 'Wexford University',
        degree: 'B.A. in Communications',
        year: '2018'
      }
    ],
    skills: [
      'Account Management',
      'Salesforce',
      'Cold Outreach',
      'Pipeline Management',
      'CRM',
      'Negotiation',
      'Forecasting'
    ]
  },
  {
    id: 'resume-30',
    name: 'Rhea Vance',
    title: 'Director of Sales',
    category: 'Sales',
    seniority: 'Executive',
    contact: {
      email: 'rhea.vance@example.com',
      phone: '(857) 854-1349',
      location: 'Austin, TX',
      linkedin: 'linkedin.com/in/rheavance'
    },
    summary: 'Director of Sales with 14+ years of experience in sales, specializing in forecasting and negotiation. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Ridgeline Sales Group',
        role: 'Director of Sales',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Negotiated renewal contracts maintaining 12% net retention rate',
          'Exceeded annual sales quota by 30%, ranking top 6 of team',
          'Built and managed pipeline of 3+ enterprise accounts worth $3M in ARR'
        ]
      },
      {
        company: 'Anchorpoint Systems',
        role: 'Senior Account Executive',
        startDate: 'Jan 2020',
        endDate: 'Dec 2022',
        bullets: [
          'Closed largest deal in company history at $800K annual contract value',
          'Trained and onboarded 30 new sales reps, reducing ramp time by 35%',
          'Negotiated renewal contracts maintaining 40% net retention rate'
        ]
      },
      {
        company: 'Corvus Commerce',
        role: 'Account Executive',
        startDate: 'Jan 2016',
        endDate: 'Dec 2020',
        bullets: [
          'Closed largest deal in company history at $300K annual contract value',
          'Trained and onboarded 20 new sales reps, reducing ramp time by 28%',
          'Managed full sales cycle from prospecting to close for mid-market accounts'
        ]
      },
      {
        company: 'Brightpath Solutions',
        role: 'Sales Development Rep',
        startDate: 'Jan 2012',
        endDate: 'Dec 2016',
        bullets: [
          'Managed full sales cycle from prospecting to close for mid-market accounts',
          'Built and managed pipeline of 8+ enterprise accounts worth $8M in ARR',
          'Trained and onboarded 25 new sales reps, reducing ramp time by 25%'
        ]
      }
    ],
    education: [
      {
        school: 'Camberwell College of Business',
        degree: 'B.A. in Business',
        year: '2012'
      }
    ],
    skills: [
      'Account Management',
      'Forecasting',
      'Pipeline Management',
      'Salesforce',
      'Negotiation',
      'CRM',
      'Cold Outreach'
    ]
  },
  {
    id: 'resume-31',
    name: 'Piper Bergstrom',
    title: 'HR Coordinator',
    category: 'Human Resources',
    seniority: 'Entry',
    contact: {
      email: 'piper.bergstrom@example.com',
      phone: '(334) 215-6869',
      location: 'Denver, CO',
      linkedin: 'linkedin.com/in/piperbergstrom'
    },
    summary: 'HR Coordinator with 1+ years of experience in human resources, specializing in dei strategy and recruiting. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Greenfield HR Solutions',
        role: 'HR Coordinator',
        startDate: 'Jan 2025',
        endDate: 'Present',
        bullets: [
          'Implemented DEI initiative that increased underrepresented hiring by 40%',
          'Led full-cycle recruiting for 5+ roles, reducing time-to-hire by 20%',
          'Built onboarding program reducing new-hire ramp time by 8 weeks'
        ]
      }
    ],
    education: [
      {
        school: 'Thistledown University',
        degree: 'M.S. in HR Management',
        year: '2025'
      }
    ],
    skills: [
      'DEI Strategy',
      'Onboarding',
      'Recruiting',
      'HRIS',
      'Compensation',
      'Performance Management',
      'Employee Relations'
    ]
  },
  {
    id: 'resume-32',
    name: 'Felix Alvarado',
    title: 'HR Business Partner',
    category: 'Human Resources',
    seniority: 'Junior',
    contact: {
      email: 'felix.alvarado@example.com',
      phone: '(282) 529-3430',
      location: 'Seattle, WA',
      linkedin: 'linkedin.com/in/felixalvarado'
    },
    summary: 'HR Business Partner with 6+ years of experience in human resources, specializing in performance management and recruiting. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Harlow People Partners',
        role: 'HR Business Partner',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Led full-cycle recruiting for 10+ roles, reducing time-to-hire by 35%',
          'Redesigned performance review process, improving employee satisfaction scores by 15%',
          'Partnered with leadership on org design for a 12-person department restructure'
        ]
      },
      {
        company: 'Greenfield HR Solutions',
        role: 'HR Coordinator',
        startDate: 'Jan 2020',
        endDate: 'Dec 2023',
        bullets: [
          'Redesigned performance review process, improving employee satisfaction scores by 40%',
          'Implemented DEI initiative that increased underrepresented hiring by 45%',
          'Built onboarding program reducing new-hire ramp time by 15 weeks'
        ]
      }
    ],
    education: [
      {
        school: 'Ravensworth College',
        degree: 'M.S. in HR Management',
        year: '2020'
      }
    ],
    skills: [
      'Performance Management',
      'Compensation',
      'Recruiting',
      'Onboarding',
      'Employee Relations',
      'HRIS',
      'DEI Strategy'
    ]
  },
  {
    id: 'resume-33',
    name: 'Zara Kowalski',
    title: 'Senior HR Business Partner',
    category: 'Human Resources',
    seniority: 'Mid',
    contact: {
      email: 'zara.kowalski@example.com',
      phone: '(775) 775-6400',
      location: 'Seattle, WA',
      linkedin: 'linkedin.com/in/zarakowalski'
    },
    summary: 'Senior HR Business Partner with 12+ years of experience in human resources, specializing in recruiting and onboarding. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Ashcombe People Ops',
        role: 'Senior HR Business Partner',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Built onboarding program reducing new-hire ramp time by 20 weeks',
          'Implemented DEI initiative that increased underrepresented hiring by 15%',
          'Led compensation benchmarking project covering 25+ roles'
        ]
      },
      {
        company: 'Northgate Talent Group',
        role: 'HR Coordinator',
        startDate: 'Jan 2018',
        endDate: 'Dec 2022',
        bullets: [
          'Implemented DEI initiative that increased underrepresented hiring by 28%',
          'Led compensation benchmarking project covering 8+ roles',
          'Rolled out new HRIS system across the company, improving reporting accuracy'
        ]
      },
      {
        company: 'Greenfield HR Solutions',
        role: 'HR Coordinator',
        startDate: 'Jan 2014',
        endDate: 'Dec 2018',
        bullets: [
          'Redesigned performance review process, improving employee satisfaction scores by 45%',
          'Managed employee relations cases for a team of 6+ across multiple departments',
          'Implemented DEI initiative that increased underrepresented hiring by 45%'
        ]
      }
    ],
    education: [
      {
        school: 'Thistledown University',
        degree: 'M.S. in HR Management',
        year: '2013'
      }
    ],
    skills: [
      'Performance Management',
      'Recruiting',
      'Compensation',
      'Onboarding',
      'DEI Strategy',
      'Employee Relations',
      'HRIS'
    ]
  },
  {
    id: 'resume-34',
    name: 'Freya Chowdhury',
    title: 'HR Manager',
    category: 'Human Resources',
    seniority: 'Senior',
    contact: {
      email: 'freya.chowdhury@example.com',
      phone: '(547) 559-1100',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/freyachowdhury'
    },
    summary: 'HR Manager with 5+ years of experience in human resources, specializing in dei strategy and hris. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Willowmere Consulting',
        role: 'HR Manager',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Built onboarding program reducing new-hire ramp time by 20 weeks',
          'Managed employee relations cases for a team of 5+ across multiple departments',
          'Led full-cycle recruiting for 25+ roles, reducing time-to-hire by 30%'
        ]
      },
      {
        company: 'Harlow People Partners',
        role: 'HR Business Partner',
        startDate: 'Jan 2021',
        endDate: 'Dec 2023',
        bullets: [
          'Redesigned performance review process, improving employee satisfaction scores by 15%',
          'Managed employee relations cases for a team of 40+ across multiple departments',
          'Built onboarding program reducing new-hire ramp time by 20 weeks'
        ]
      }
    ],
    education: [
      {
        school: 'Ravensworth College',
        degree: 'M.S. in HR Management',
        year: '2021'
      }
    ],
    skills: [
      'DEI Strategy',
      'Performance Management',
      'Onboarding',
      'Recruiting',
      'HRIS',
      'Employee Relations',
      'Compensation'
    ]
  },
  {
    id: 'resume-35',
    name: 'Derek Nakamura',
    title: 'Director of People',
    category: 'Human Resources',
    seniority: 'Executive',
    contact: {
      email: 'derek.nakamura@example.com',
      phone: '(409) 508-4460',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/dereknakamura'
    },
    summary: 'Director of People with 11+ years of experience in human resources, specializing in recruiting and recruiting. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Ashcombe People Ops',
        role: 'Director of People',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Led full-cycle recruiting for 15+ roles, reducing time-to-hire by 20%',
          'Led compensation benchmarking project covering 10+ roles',
          'Partnered with leadership on org design for a 12-person department restructure'
        ]
      },
      {
        company: 'Willowmere Consulting',
        role: 'Senior HR Business Partner',
        startDate: 'Jan 2020',
        endDate: 'Dec 2022',
        bullets: [
          'Partnered with leadership on org design for a 8-person department restructure',
          'Managed employee relations cases for a team of 20+ across multiple departments',
          'Led compensation benchmarking project covering 2+ roles'
        ]
      },
      {
        company: 'Harlow People Partners',
        role: 'HR Business Partner',
        startDate: 'Jan 2018',
        endDate: 'Dec 2020',
        bullets: [
          'Led full-cycle recruiting for 6+ roles, reducing time-to-hire by 30%',
          'Partnered with leadership on org design for a 25-person department restructure',
          'Led compensation benchmarking project covering 12+ roles'
        ]
      },
      {
        company: 'Northgate Talent Group',
        role: 'HR Coordinator',
        startDate: 'Jan 2015',
        endDate: 'Dec 2018',
        bullets: [
          'Rolled out new HRIS system across the company, improving reporting accuracy',
          'Managed employee relations cases for a team of 3+ across multiple departments',
          'Redesigned performance review process, improving employee satisfaction scores by 15%'
        ]
      }
    ],
    education: [
      {
        school: 'Ravensworth College',
        degree: 'M.S. in HR Management',
        year: '2015'
      }
    ],
    skills: [
      'HRIS',
      'Compensation',
      'Onboarding',
      'Performance Management',
      'DEI Strategy',
      'Employee Relations',
      'Recruiting'
    ]
  },
  {
    id: 'resume-36',
    name: 'Talia Marsh',
    title: 'Financial Analyst',
    category: 'Finance',
    seniority: 'Entry',
    contact: {
      email: 'talia.marsh@example.com',
      phone: '(787) 614-7843',
      location: 'Atlanta, GA',
      linkedin: 'linkedin.com/in/taliamarsh'
    },
    summary: 'Financial Analyst with 2+ years of experience in finance, specializing in sql and gaap. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Northaven Advisors',
        role: 'Financial Analyst',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Led monthly close process, reducing close timeline from 30 days to 30 days',
          'Built financial models supporting $4M in budget planning decisions',
          'Partnered with FP&A to build 3-year forecasting model used in board presentations'
        ]
      }
    ],
    education: [
      {
        school: 'Ambervale University',
        degree: 'B.S. in Finance',
        year: '2024'
      }
    ],
    skills: [
      'Budgeting',
      'Variance Analysis',
      'GAAP',
      'Forecasting',
      'Financial Modeling',
      'Excel',
      'Board Reporting',
      'SQL'
    ]
  },
  {
    id: 'resume-37',
    name: 'Mason Farrow',
    title: 'Senior Financial Analyst',
    category: 'Finance',
    seniority: 'Junior',
    contact: {
      email: 'mason.farrow@example.com',
      phone: '(377) 816-3504',
      location: 'Seattle, WA',
      linkedin: 'linkedin.com/in/masonfarrow'
    },
    summary: 'Senior Financial Analyst with 6+ years of experience in finance, specializing in variance analysis and budgeting. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Ledgerwood Financial',
        role: 'Senior Financial Analyst',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Led due diligence for acquisition valued at $8M',
          'Presented quarterly financial results to executive leadership and board members',
          'Automated reporting workflows in Excel/SQL, cutting reporting time by 28%'
        ]
      },
      {
        company: 'Northaven Advisors',
        role: 'Financial Analyst',
        startDate: 'Jan 2020',
        endDate: 'Dec 2024',
        bullets: [
          'Presented quarterly financial results to executive leadership and board members',
          'Managed $30M departmental budget with zero audit findings',
          'Built financial models supporting $5M in budget planning decisions'
        ]
      }
    ],
    education: [
      {
        school: 'Kirkland School of Finance',
        degree: 'B.S. in Finance',
        year: '2020'
      }
    ],
    skills: [
      'Forecasting',
      'Financial Modeling',
      'Variance Analysis',
      'GAAP',
      'Excel',
      'Budgeting',
      'Board Reporting',
      'SQL'
    ]
  },
  {
    id: 'resume-38',
    name: 'Aiden Dubois',
    title: 'Finance Manager',
    category: 'Finance',
    seniority: 'Mid',
    contact: {
      email: 'aiden.dubois@example.com',
      phone: '(263) 661-2695',
      location: 'Boston, MA',
      linkedin: 'linkedin.com/in/aidendubois'
    },
    summary: 'Finance Manager with 9+ years of experience in finance, specializing in board reporting and forecasting. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Sterling Peak Finance',
        role: 'Finance Manager',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Led due diligence for acquisition valued at $25M',
          'Automated reporting workflows in Excel/SQL, cutting reporting time by 25%',
          'Managed $25M departmental budget with zero audit findings'
        ]
      },
      {
        company: 'Bramwell & Co.',
        role: 'Financial Analyst',
        startDate: 'Jan 2020',
        endDate: 'Dec 2022',
        bullets: [
          'Led due diligence for acquisition valued at $12M',
          'Built financial models supporting $6M in budget planning decisions',
          'Partnered with FP&A to build 3-year forecasting model used in board presentations'
        ]
      },
      {
        company: 'Northaven Advisors',
        role: 'Financial Analyst',
        startDate: 'Jan 2017',
        endDate: 'Dec 2020',
        bullets: [
          'Led monthly close process, reducing close timeline from 12 days to 12 days',
          'Analyzed variance across 2 business units, identifying $200K in savings opportunities',
          'Partnered with FP&A to build 3-year forecasting model used in board presentations'
        ]
      }
    ],
    education: [
      {
        school: 'Ambervale University',
        degree: 'M.B.A. in Finance',
        year: '2017'
      }
    ],
    skills: [
      'Excel',
      'Variance Analysis',
      'GAAP',
      'SQL',
      'Budgeting',
      'Board Reporting',
      'Financial Modeling',
      'Forecasting'
    ]
  },
  {
    id: 'resume-39',
    name: 'Adrian Whitfield',
    title: 'Senior Finance Manager',
    category: 'Finance',
    seniority: 'Senior',
    contact: {
      email: 'adrian.whitfield@example.com',
      phone: '(517) 871-7421',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/adrianwhitfield'
    },
    summary: 'Senior Finance Manager with 5+ years of experience in finance, specializing in forecasting and sql. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Bramwell & Co.',
        role: 'Senior Finance Manager',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Partnered with FP&A to build 3-year forecasting model used in board presentations',
          'Automated reporting workflows in Excel/SQL, cutting reporting time by 40%',
          'Led due diligence for acquisition valued at $4M'
        ]
      },
      {
        company: 'Copperfield Capital',
        role: 'Senior Financial Analyst',
        startDate: 'Jan 2021',
        endDate: 'Dec 2024',
        bullets: [
          'Managed $40M departmental budget with zero audit findings',
          'Partnered with FP&A to build 3-year forecasting model used in board presentations',
          'Presented quarterly financial results to executive leadership and board members'
        ]
      }
    ],
    education: [
      {
        school: 'Kirkland School of Finance',
        degree: 'M.B.A. in Finance',
        year: '2020'
      }
    ],
    skills: [
      'SQL',
      'Financial Modeling',
      'Forecasting',
      'GAAP',
      'Budgeting',
      'Excel',
      'Board Reporting',
      'Variance Analysis'
    ]
  },
  {
    id: 'resume-40',
    name: 'Nina Zabala',
    title: 'Director of Finance',
    category: 'Finance',
    seniority: 'Executive',
    contact: {
      email: 'nina.zabala@example.com',
      phone: '(825) 491-8355',
      location: 'Denver, CO',
      linkedin: 'linkedin.com/in/ninazabala'
    },
    summary: 'Director of Finance with 13+ years of experience in finance, specializing in budgeting and board reporting. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Ledgerwood Financial',
        role: 'Director of Finance',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Automated reporting workflows in Excel/SQL, cutting reporting time by 45%',
          'Presented quarterly financial results to executive leadership and board members',
          'Led monthly close process, reducing close timeline from 25 days to 25 days'
        ]
      },
      {
        company: 'Northaven Advisors',
        role: 'Finance Manager',
        startDate: 'Jan 2019',
        endDate: 'Dec 2022',
        bullets: [
          'Automated reporting workflows in Excel/SQL, cutting reporting time by 18%',
          'Built financial models supporting $5M in budget planning decisions',
          'Analyzed variance across 40 business units, identifying $4000K in savings opportunities'
        ]
      },
      {
        company: 'Sterling Peak Finance',
        role: 'Senior Financial Analyst',
        startDate: 'Jan 2017',
        endDate: 'Dec 2019',
        bullets: [
          'Partnered with FP&A to build 3-year forecasting model used in board presentations',
          'Led monthly close process, reducing close timeline from 40 days to 40 days',
          'Presented quarterly financial results to executive leadership and board members'
        ]
      },
      {
        company: 'Copperfield Capital',
        role: 'Financial Analyst',
        startDate: 'Jan 2013',
        endDate: 'Dec 2017',
        bullets: [
          'Built financial models supporting $40M in budget planning decisions',
          'Automated reporting workflows in Excel/SQL, cutting reporting time by 40%',
          'Analyzed variance across 10 business units, identifying $1000K in savings opportunities'
        ]
      }
    ],
    education: [
      {
        school: 'Ambervale University',
        degree: 'M.B.A. in Finance',
        year: '2012'
      }
    ],
    skills: [
      'Forecasting',
      'Excel',
      'SQL',
      'Variance Analysis',
      'GAAP',
      'Board Reporting',
      'Budgeting',
      'Financial Modeling'
    ]
  },
  {
    id: 'resume-41',
    name: 'Yuki Patel',
    title: 'Project Coordinator',
    category: 'Project Management',
    seniority: 'Entry',
    contact: {
      email: 'yuki.patel@example.com',
      phone: '(285) 981-3626',
      location: 'Atlanta, GA',
      linkedin: 'linkedin.com/in/yukipatel'
    },
    summary: 'Project Coordinator with 2+ years of experience in project management, specializing in scrum and risk management. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Fieldstone PMO',
        role: 'Project Coordinator',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Led team of 20 across engineering, design, and QA on flagship product release',
          'Implemented Agile framework, improving sprint delivery predictability by 22%',
          'Facilitated stakeholder alignment across 40 departments for company-wide initiative'
        ]
      }
    ],
    education: [
      {
        school: 'Oakmere State University',
        degree: 'B.S. in Business Administration',
        year: '2023'
      }
    ],
    skills: [
      'Roadmapping',
      'Scrum',
      'Cross-functional Leadership',
      'Risk Management',
      'Budgeting',
      'Stakeholder Management',
      'Agile',
      'Jira'
    ]
  },
  {
    id: 'resume-42',
    name: 'Tara Lund',
    title: 'Project Manager',
    category: 'Project Management',
    seniority: 'Junior',
    contact: {
      email: 'tara.lund@example.com',
      phone: '(219) 462-4533',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/taralund'
    },
    summary: 'Project Manager with 6+ years of experience in project management, specializing in agile and scrum. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Rosemont Program Office',
        role: 'Project Manager',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Delivered cross-functional product launch 8 weeks ahead of schedule',
          'Introduced project tracking dashboard adopted across 10 teams',
          'Led team of 10 across engineering, design, and QA on flagship product release'
        ]
      },
      {
        company: 'Ashworth Delivery Group',
        role: 'Project Coordinator',
        startDate: 'Jan 2020',
        endDate: 'Dec 2023',
        bullets: [
          'Led team of 8 across engineering, design, and QA on flagship product release',
          'Introduced project tracking dashboard adopted across 2 teams',
          'Managed portfolio of 3 concurrent projects with combined budget of $3M'
        ]
      }
    ],
    education: [
      {
        school: 'Wrenfield College of Management',
        degree: 'PMP Certification',
        year: '2019'
      }
    ],
    skills: [
      'Budgeting',
      'Roadmapping',
      'Scrum',
      'Cross-functional Leadership',
      'Agile',
      'Risk Management',
      'Jira',
      'Stakeholder Management'
    ]
  },
  {
    id: 'resume-43',
    name: 'Diego Abernathy',
    title: 'Senior Project Manager',
    category: 'Project Management',
    seniority: 'Mid',
    contact: {
      email: 'diego.abernathy@example.com',
      phone: '(459) 965-1266',
      location: 'Boston, MA',
      linkedin: 'linkedin.com/in/diegoabernathy'
    },
    summary: 'Senior Project Manager with 8+ years of experience in project management, specializing in roadmapping and budgeting. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Rosemont Program Office',
        role: 'Senior Project Manager',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Led team of 2 across engineering, design, and QA on flagship product release',
          'Implemented Agile framework, improving sprint delivery predictability by 45%',
          'Managed portfolio of 40 concurrent projects with combined budget of $40M'
        ]
      },
      {
        company: 'Blackwood Projects Inc.',
        role: 'Project Coordinator',
        startDate: 'Jan 2020',
        endDate: 'Dec 2023',
        bullets: [
          'Delivered cross-functional product launch 20 weeks ahead of schedule',
          'Managed portfolio of 2 concurrent projects with combined budget of $2M',
          'Led team of 15 across engineering, design, and QA on flagship product release'
        ]
      },
      {
        company: 'Crestline Program Partners',
        role: 'Project Coordinator',
        startDate: 'Jan 2018',
        endDate: 'Dec 2020',
        bullets: [
          'Implemented Agile framework, improving sprint delivery predictability by 40%',
          'Introduced project tracking dashboard adopted across 8 teams',
          'Led team of 20 across engineering, design, and QA on flagship product release'
        ]
      }
    ],
    education: [
      {
        school: 'Fairhaven University',
        degree: 'PMP Certification',
        year: '2017'
      }
    ],
    skills: [
      'Jira',
      'Budgeting',
      'Roadmapping',
      'Agile',
      'Cross-functional Leadership',
      'Risk Management',
      'Stakeholder Management',
      'Scrum'
    ]
  },
  {
    id: 'resume-44',
    name: 'Piper Sharma',
    title: 'Program Manager',
    category: 'Project Management',
    seniority: 'Senior',
    contact: {
      email: 'piper.sharma@example.com',
      phone: '(459) 237-4131',
      location: 'Atlanta, GA',
      linkedin: 'linkedin.com/in/pipersharma'
    },
    summary: 'Program Manager with 7+ years of experience in project management, specializing in roadmapping and cross-functional leadership. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Fieldstone PMO',
        role: 'Program Manager',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Delivered cross-functional product launch 30 weeks ahead of schedule',
          'Managed vendor relationships and contracts valued at $400K annually',
          'Reduced project delivery delays by 35% through improved risk management process'
        ]
      },
      {
        company: 'Ashworth Delivery Group',
        role: 'Project Manager',
        startDate: 'Jan 2019',
        endDate: 'Dec 2022',
        bullets: [
          'Implemented Agile framework, improving sprint delivery predictability by 30%',
          'Managed vendor relationships and contracts valued at $2500K annually',
          'Facilitated stakeholder alignment across 40 departments for company-wide initiative'
        ]
      }
    ],
    education: [
      {
        school: 'Wrenfield College of Management',
        degree: 'B.A. in Management',
        year: '2019'
      }
    ],
    skills: [
      'Scrum',
      'Budgeting',
      'Stakeholder Management',
      'Agile',
      'Jira',
      'Risk Management',
      'Roadmapping',
      'Cross-functional Leadership'
    ]
  },
  {
    id: 'resume-45',
    name: 'Sana Jacobsen',
    title: 'Director of Program Management',
    category: 'Project Management',
    seniority: 'Executive',
    contact: {
      email: 'sana.jacobsen@example.com',
      phone: '(329) 268-4866',
      location: 'Boston, MA',
      linkedin: 'linkedin.com/in/sanajacobsen'
    },
    summary: 'Director of Program Management with 14+ years of experience in project management, specializing in cross-functional leadership and agile. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Crestline Program Partners',
        role: 'Director of Program Management',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Managed vendor relationships and contracts valued at $1200K annually',
          'Led team of 8 across engineering, design, and QA on flagship product release',
          'Facilitated stakeholder alignment across 12 departments for company-wide initiative'
        ]
      },
      {
        company: 'Fieldstone PMO',
        role: 'Senior Project Manager',
        startDate: 'Jan 2020',
        endDate: 'Dec 2023',
        bullets: [
          'Reduced project delivery delays by 28% through improved risk management process',
          'Managed vendor relationships and contracts valued at $300K annually',
          'Managed portfolio of 20 concurrent projects with combined budget of $20M'
        ]
      },
      {
        company: 'Ashworth Delivery Group',
        role: 'Project Manager',
        startDate: 'Jan 2016',
        endDate: 'Dec 2020',
        bullets: [
          'Reduced project delivery delays by 25% through improved risk management process',
          'Implemented Agile framework, improving sprint delivery predictability by 22%',
          'Managed portfolio of 6 concurrent projects with combined budget of $6M'
        ]
      },
      {
        company: 'Rosemont Program Office',
        role: 'Project Coordinator',
        startDate: 'Jan 2012',
        endDate: 'Dec 2016',
        bullets: [
          'Managed vendor relationships and contracts valued at $1200K annually',
          'Delivered cross-functional product launch 12 weeks ahead of schedule',
          'Facilitated stakeholder alignment across 30 departments for company-wide initiative'
        ]
      }
    ],
    education: [
      {
        school: 'Fairhaven University',
        degree: 'B.S. in Business Administration',
        year: '2012'
      }
    ],
    skills: [
      'Roadmapping',
      'Jira',
      'Budgeting',
      'Agile',
      'Risk Management',
      'Cross-functional Leadership',
      'Scrum',
      'Stakeholder Management'
    ]
  },
  {
    id: 'resume-46',
    name: 'Leo Eriksen',
    title: 'Junior Copywriter',
    category: 'Content Writing',
    seniority: 'Entry',
    contact: {
      email: 'leo.eriksen@example.com',
      phone: '(730) 596-2929',
      location: 'Atlanta, GA',
      linkedin: 'linkedin.com/in/leoeriksen'
    },
    summary: 'Junior Copywriter with 1+ years of experience in content writing, specializing in seo writing and editing. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Wrenhollow Studios',
        role: 'Junior Copywriter',
        startDate: 'Jan 2025',
        endDate: 'Present',
        bullets: [
          'Led editorial calendar and managed 8 freelance writers',
          'Collaborated with SEO team to optimize 12+ pages, improving rankings for target keywords',
          'Wrote email and landing page copy that improved conversion rate by 18%'
        ]
      }
    ],
    education: [
      {
        school: 'Hawthorne University',
        degree: 'B.A. in Communications',
        year: '2025'
      }
    ],
    skills: [
      'CMS (WordPress)',
      'Content Strategy',
      'Editing',
      'Brand Voice',
      'Storytelling',
      'SEO Writing',
      'Copywriting'
    ]
  },
  {
    id: 'resume-47',
    name: 'Omar Marsh',
    title: 'Content Writer',
    category: 'Content Writing',
    seniority: 'Junior',
    contact: {
      email: 'omar.marsh@example.com',
      phone: '(226) 569-7044',
      location: 'Raleigh, NC',
      linkedin: 'linkedin.com/in/omarmarsh'
    },
    summary: 'Content Writer with 8+ years of experience in content writing, specializing in storytelling and editing. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Cobblestone Media',
        role: 'Content Writer',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Created brand voice guidelines adopted across all marketing channels',
          'Collaborated with SEO team to optimize 4+ pages, improving rankings for target keywords',
          'Wrote email and landing page copy that improved conversion rate by 18%'
        ]
      },
      {
        company: 'Northshore Content Co.',
        role: 'Junior Copywriter',
        startDate: 'Jan 2018',
        endDate: 'Dec 2022',
        bullets: [
          'Managed content production budget of $80K annually',
          'Wrote and published 8+ articles generating 8K+ monthly organic visits',
          'Collaborated with SEO team to optimize 15+ pages, improving rankings for target keywords'
        ]
      }
    ],
    education: [
      {
        school: 'Hawthorne University',
        degree: 'B.A. in English',
        year: '2018'
      }
    ],
    skills: [
      'Content Strategy',
      'Storytelling',
      'SEO Writing',
      'CMS (WordPress)',
      'Editing',
      'Copywriting',
      'Brand Voice'
    ]
  },
  {
    id: 'resume-48',
    name: 'Andres Paredes',
    title: 'Senior Content Writer',
    category: 'Content Writing',
    seniority: 'Mid',
    contact: {
      email: 'andres.paredes@example.com',
      phone: '(764) 481-3050',
      location: 'Atlanta, GA',
      linkedin: 'linkedin.com/in/andresparedes'
    },
    summary: 'Senior Content Writer with 9+ years of experience in content writing, specializing in seo writing and brand voice. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Northshore Content Co.',
        role: 'Senior Content Writer',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Produced long-form case studies that supported $1200K in sales pipeline',
          'Collaborated with SEO team to optimize 10+ pages, improving rankings for target keywords',
          'Managed content production budget of $200K annually'
        ]
      },
      {
        company: 'Inkwell Media Studio',
        role: 'Junior Copywriter',
        startDate: 'Jan 2021',
        endDate: 'Dec 2023',
        bullets: [
          'Collaborated with SEO team to optimize 12+ pages, improving rankings for target keywords',
          'Managed content production budget of $250K annually',
          'Wrote and published 8+ articles generating 8K+ monthly organic visits'
        ]
      },
      {
        company: 'Cobblestone Media',
        role: 'Junior Copywriter',
        startDate: 'Jan 2017',
        endDate: 'Dec 2021',
        bullets: [
          'Led editorial calendar and managed 10 freelance writers',
          'Produced long-form case studies that supported $200K in sales pipeline',
          'Developed content strategy that grew blog traffic by 18% in 15 months'
        ]
      }
    ],
    education: [
      {
        school: 'Hawthorne University',
        degree: 'B.A. in Journalism',
        year: '2016'
      }
    ],
    skills: [
      'Content Strategy',
      'SEO Writing',
      'Brand Voice',
      'Storytelling',
      'Editing',
      'Copywriting',
      'CMS (WordPress)'
    ]
  },
  {
    id: 'resume-49',
    name: 'Arjun Osei',
    title: 'Content Strategist',
    category: 'Content Writing',
    seniority: 'Senior',
    contact: {
      email: 'arjun.osei@example.com',
      phone: '(274) 905-1981',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/arjunosei'
    },
    summary: 'Content Strategist with 6+ years of experience in content writing, specializing in content strategy and editing. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Inkwell Media Studio',
        role: 'Content Strategist',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Led editorial calendar and managed 20 freelance writers',
          'Developed content strategy that grew blog traffic by 40% in 8 months',
          'Collaborated with SEO team to optimize 2+ pages, improving rankings for target keywords'
        ]
      },
      {
        company: 'Northshore Content Co.',
        role: 'Content Writer',
        startDate: 'Jan 2020',
        endDate: 'Dec 2022',
        bullets: [
          'Wrote and published 6+ articles generating 6K+ monthly organic visits',
          'Collaborated with SEO team to optimize 5+ pages, improving rankings for target keywords',
          'Created brand voice guidelines adopted across all marketing channels'
        ]
      }
    ],
    education: [
      {
        school: 'Sablewood University',
        degree: 'B.A. in Journalism',
        year: '2020'
      }
    ],
    skills: [
      'Brand Voice',
      'Copywriting',
      'Editing',
      'Content Strategy',
      'CMS (WordPress)',
      'SEO Writing',
      'Storytelling'
    ]
  },
  {
    id: 'resume-50',
    name: 'Tara Grimaldi',
    title: 'Head of Content',
    category: 'Content Writing',
    seniority: 'Executive',
    contact: {
      email: 'tara.grimaldi@example.com',
      phone: '(869) 888-8710',
      location: 'Atlanta, GA',
      linkedin: 'linkedin.com/in/taragrimaldi'
    },
    summary: 'Head of Content with 14+ years of experience in content writing, specializing in editing and cms (wordpress). Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Cobblestone Media',
        role: 'Head of Content',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Led editorial calendar and managed 8 freelance writers',
          'Managed content production budget of $100K annually',
          'Collaborated with SEO team to optimize 40+ pages, improving rankings for target keywords'
        ]
      },
      {
        company: 'Wrenhollow Studios',
        role: 'Senior Content Writer',
        startDate: 'Jan 2018',
        endDate: 'Dec 2022',
        bullets: [
          'Developed content strategy that grew blog traffic by 15% in 12 months',
          'Led editorial calendar and managed 6 freelance writers',
          'Managed content production budget of $50K annually'
        ]
      },
      {
        company: 'Inkwell Media Studio',
        role: 'Content Writer',
        startDate: 'Jan 2016',
        endDate: 'Dec 2018',
        bullets: [
          'Wrote and published 20+ articles generating 20K+ monthly organic visits',
          'Led editorial calendar and managed 5 freelance writers',
          'Wrote email and landing page copy that improved conversion rate by 40%'
        ]
      },
      {
        company: 'Northshore Content Co.',
        role: 'Junior Copywriter',
        startDate: 'Jan 2012',
        endDate: 'Dec 2016',
        bullets: [
          'Collaborated with SEO team to optimize 12+ pages, improving rankings for target keywords',
          'Developed content strategy that grew blog traffic by 30% in 12 months',
          'Produced long-form case studies that supported $600K in sales pipeline'
        ]
      }
    ],
    education: [
      {
        school: 'Hawthorne University',
        degree: 'B.A. in Journalism',
        year: '2012'
      }
    ],
    skills: [
      'Copywriting',
      'Storytelling',
      'Editing',
      'CMS (WordPress)',
      'Brand Voice',
      'Content Strategy',
      'SEO Writing'
    ]
  },
  {
    id: 'resume-51',
    name: 'Yuki Bennett',
    title: 'Operations Coordinator',
    category: 'Operations Management',
    seniority: 'Entry',
    contact: {
      email: 'yuki.bennett@example.com',
      phone: '(486) 838-2946',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/yukibennett'
    },
    summary: 'Operations Coordinator with 2+ years of experience in operations management, specializing in kpi tracking and inventory management. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Fernbridge Operations Group',
        role: 'Operations Coordinator',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Reduced operational costs by $80K annually through vendor renegotiation',
          'Managed annual operating budget of $8M with zero compliance issues',
          'Oversaw supply chain logistics for 10+ SKUs across multiple regions'
        ]
      }
    ],
    education: [
      {
        school: 'Dunmore State University',
        degree: 'B.A. in Business Administration',
        year: '2023'
      }
    ],
    skills: [
      'Inventory Management',
      'KPI Tracking',
      'Supply Chain',
      'Process Improvement',
      'Logistics',
      'Vendor Management',
      'Operations Management'
    ]
  },
  {
    id: 'resume-52',
    name: 'Sofia Farrow',
    title: 'Operations Manager',
    category: 'Operations Management',
    seniority: 'Junior',
    contact: {
      email: 'sofia.farrow@example.com',
      phone: '(925) 776-5911',
      location: 'Raleigh, NC',
      linkedin: 'linkedin.com/in/sofiafarrow'
    },
    summary: 'Operations Manager with 6+ years of experience in operations management, specializing in inventory management and logistics. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Ashland Supply Co.',
        role: 'Operations Manager',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Oversaw supply chain logistics for 5+ SKUs across multiple regions',
          'Built KPI dashboard tracking operational efficiency across 15 departments',
          'Managed daily operations for a team of 15 across 15 locations'
        ]
      },
      {
        company: 'Thornwell Ops Partners',
        role: 'Operations Coordinator',
        startDate: 'Jan 2020',
        endDate: 'Dec 2022',
        bullets: [
          'Streamlined warehouse operations, reducing fulfillment time by 30%',
          'Managed daily operations for a team of 15 across 15 locations',
          'Oversaw supply chain logistics for 4+ SKUs across multiple regions'
        ]
      }
    ],
    education: [
      {
        school: 'Dunmore State University',
        degree: 'M.B.A.',
        year: '2019'
      }
    ],
    skills: [
      'Inventory Management',
      'Supply Chain',
      'Process Improvement',
      'KPI Tracking',
      'Operations Management',
      'Vendor Management',
      'Logistics'
    ]
  },
  {
    id: 'resume-53',
    name: 'Sasha Cho',
    title: 'Senior Operations Manager',
    category: 'Operations Management',
    seniority: 'Mid',
    contact: {
      email: 'sasha.cho@example.com',
      phone: '(341) 731-4397',
      location: 'Minneapolis, MN',
      linkedin: 'linkedin.com/in/sashacho'
    },
    summary: 'Senior Operations Manager with 10+ years of experience in operations management, specializing in operations management and vendor management. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Ashland Supply Co.',
        role: 'Senior Operations Manager',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Led process improvement initiative improving throughput by 45%',
          'Built KPI dashboard tracking operational efficiency across 2 departments',
          'Oversaw supply chain logistics for 12+ SKUs across multiple regions'
        ]
      },
      {
        company: 'Thornwell Ops Partners',
        role: 'Operations Coordinator',
        startDate: 'Jan 2019',
        endDate: 'Dec 2023',
        bullets: [
          'Implemented inventory management system, cutting stock discrepancies by 30%',
          'Oversaw supply chain logistics for 4+ SKUs across multiple regions',
          'Streamlined warehouse operations, reducing fulfillment time by 40%'
        ]
      },
      {
        company: 'Fernbridge Operations Group',
        role: 'Operations Coordinator',
        startDate: 'Jan 2016',
        endDate: 'Dec 2019',
        bullets: [
          'Reduced operational costs by $50K annually through vendor renegotiation',
          'Built KPI dashboard tracking operational efficiency across 20 departments',
          'Oversaw supply chain logistics for 5+ SKUs across multiple regions'
        ]
      }
    ],
    education: [
      {
        school: 'Dunmore State University',
        degree: 'M.B.A.',
        year: '2015'
      }
    ],
    skills: [
      'Logistics',
      'Process Improvement',
      'KPI Tracking',
      'Supply Chain',
      'Inventory Management',
      'Operations Management',
      'Vendor Management'
    ]
  },
  {
    id: 'resume-54',
    name: 'Nora Winslow',
    title: 'Director of Operations',
    category: 'Operations Management',
    seniority: 'Senior',
    contact: {
      email: 'nora.winslow@example.com',
      phone: '(756) 588-7464',
      location: 'Boston, MA',
      linkedin: 'linkedin.com/in/norawinslow'
    },
    summary: 'Director of Operations with 7+ years of experience in operations management, specializing in inventory management and vendor management. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Northmoor Operations',
        role: 'Director of Operations',
        startDate: 'Jan 2023',
        endDate: 'Present',
        bullets: [
          'Oversaw supply chain logistics for 15+ SKUs across multiple regions',
          'Managed daily operations for a team of 15 across 15 locations',
          'Implemented inventory management system, cutting stock discrepancies by 45%'
        ]
      },
      {
        company: 'Redcliff Distribution',
        role: 'Operations Manager',
        startDate: 'Jan 2019',
        endDate: 'Dec 2023',
        bullets: [
          'Led process improvement initiative improving throughput by 20%',
          'Managed annual operating budget of $6M with zero compliance issues',
          'Implemented inventory management system, cutting stock discrepancies by 20%'
        ]
      }
    ],
    education: [
      {
        school: 'Chatsworth College of Business',
        degree: 'B.S. in Operations Management',
        year: '2018'
      }
    ],
    skills: [
      'Process Improvement',
      'KPI Tracking',
      'Supply Chain',
      'Logistics',
      'Inventory Management',
      'Vendor Management',
      'Operations Management'
    ]
  },
  {
    id: 'resume-55',
    name: 'Omar Fitzgerald',
    title: 'VP of Operations',
    category: 'Operations Management',
    seniority: 'Executive',
    contact: {
      email: 'omar.fitzgerald@example.com',
      phone: '(291) 867-4804',
      location: 'Minneapolis, MN',
      linkedin: 'linkedin.com/in/omarfitzgerald'
    },
    summary: 'VP of Operations with 13+ years of experience in operations management, specializing in operations management and kpi tracking. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Kestrel Logistics',
        role: 'VP of Operations',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Managed daily operations for a team of 25 across 25 locations',
          'Reduced operational costs by $300K annually through vendor renegotiation',
          'Implemented inventory management system, cutting stock discrepancies by 20%'
        ]
      },
      {
        company: 'Ashland Supply Co.',
        role: 'Senior Operations Manager',
        startDate: 'Jan 2018',
        endDate: 'Dec 2022',
        bullets: [
          'Led process improvement initiative improving throughput by 18%',
          'Managed annual operating budget of $3M with zero compliance issues',
          'Oversaw supply chain logistics for 30+ SKUs across multiple regions'
        ]
      },
      {
        company: 'Fernbridge Operations Group',
        role: 'Operations Manager',
        startDate: 'Jan 2016',
        endDate: 'Dec 2018',
        bullets: [
          'Implemented inventory management system, cutting stock discrepancies by 20%',
          'Streamlined warehouse operations, reducing fulfillment time by 20%',
          'Oversaw supply chain logistics for 2+ SKUs across multiple regions'
        ]
      },
      {
        company: 'Thornwell Ops Partners',
        role: 'Operations Coordinator',
        startDate: 'Jan 2013',
        endDate: 'Dec 2016',
        bullets: [
          'Oversaw supply chain logistics for 3+ SKUs across multiple regions',
          'Managed annual operating budget of $40M with zero compliance issues',
          'Implemented inventory management system, cutting stock discrepancies by 35%'
        ]
      }
    ],
    education: [
      {
        school: 'Chatsworth College of Business',
        degree: 'M.B.A.',
        year: '2012'
      }
    ],
    skills: [
      'Supply Chain',
      'Logistics',
      'Vendor Management',
      'Inventory Management',
      'Process Improvement',
      'Operations Management',
      'KPI Tracking'
    ]
  },
  {
    id: 'resume-56',
    name: 'Jonah Abernathy',
    title: 'Customer Support Specialist',
    category: 'Customer Success',
    seniority: 'Entry',
    contact: {
      email: 'jonah.abernathy@example.com',
      phone: '(397) 315-6417',
      location: 'Chicago, IL',
      linkedin: 'linkedin.com/in/jonahabernathy'
    },
    summary: 'Customer Support Specialist with 1+ years of experience in customer success, specializing in salesforce and zendesk. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Clearharbor Customer Group',
        role: 'Customer Support Specialist',
        startDate: 'Jan 2025',
        endDate: 'Present',
        bullets: [
          'Maintained customer satisfaction (CSAT) score above 95% for 2 consecutive quarters',
          'Trained and mentored 40 new customer success hires',
          'Improved customer retention rate by 22% through proactive success planning'
        ]
      }
    ],
    education: [
      {
        school: 'Brookhaven University',
        degree: 'B.A. in Hospitality Management',
        year: '2024'
      }
    ],
    skills: [
      'Account Management',
      'Customer Advocacy',
      'Zendesk',
      'Upselling',
      'Customer Retention',
      'Onboarding',
      'Salesforce'
    ]
  },
  {
    id: 'resume-57',
    name: 'Meera Jansen',
    title: 'Customer Success Manager',
    category: 'Customer Success',
    seniority: 'Junior',
    contact: {
      email: 'meera.jansen@example.com',
      phone: '(537) 509-1187',
      location: 'Atlanta, GA',
      linkedin: 'linkedin.com/in/meerajansen'
    },
    summary: 'Customer Success Manager with 6+ years of experience in customer success, specializing in customer advocacy and zendesk. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Everbright Support Co.',
        role: 'Customer Success Manager',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Drove upsell/expansion revenue of $2000K through account growth strategy',
          'Maintained customer satisfaction (CSAT) score above 95% for 40 consecutive quarters',
          'Reduced average response time from 4 hours to under 1 hour'
        ]
      },
      {
        company: 'Northline Client Success',
        role: 'Customer Support Specialist',
        startDate: 'Jan 2020',
        endDate: 'Dec 2024',
        bullets: [
          'Maintained customer satisfaction (CSAT) score above 95% for 15 consecutive quarters',
          'Trained and mentored 3 new customer success hires',
          'Led onboarding program that decreased time-to-value by 15%'
        ]
      }
    ],
    education: [
      {
        school: 'Brookhaven University',
        degree: 'B.S. in Communications',
        year: '2019'
      }
    ],
    skills: [
      'Customer Retention',
      'Customer Advocacy',
      'Salesforce',
      'Zendesk',
      'Account Management',
      'Onboarding',
      'Upselling'
    ]
  },
  {
    id: 'resume-58',
    name: 'Samuel Duarte',
    title: 'Senior Customer Success Manager',
    category: 'Customer Success',
    seniority: 'Mid',
    contact: {
      email: 'samuel.duarte@example.com',
      phone: '(760) 717-4312',
      location: 'San Diego, CA',
      linkedin: 'linkedin.com/in/samuelduarte'
    },
    summary: 'Senior Customer Success Manager with 10+ years of experience in customer success, specializing in account management and customer advocacy. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Northline Client Success',
        role: 'Senior Customer Success Manager',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Trained and mentored 10 new customer success hires',
          'Reduced average response time from 15 hours to under 1 hour',
          'Improved customer retention rate by 15% through proactive success planning'
        ]
      },
      {
        company: 'Clearharbor Customer Group',
        role: 'Customer Support Specialist',
        startDate: 'Jan 2020',
        endDate: 'Dec 2024',
        bullets: [
          'Built playbooks adopted by a team of 5 CSMs company-wide',
          'Reduced average response time from 4 hours to under 1 hour',
          'Trained and mentored 4 new customer success hires'
        ]
      },
      {
        company: 'Everbright Support Co.',
        role: 'Customer Support Specialist',
        startDate: 'Jan 2016',
        endDate: 'Dec 2020',
        bullets: [
          'Drove upsell/expansion revenue of $1500K through account growth strategy',
          'Led onboarding program that decreased time-to-value by 35%',
          'Trained and mentored 40 new customer success hires'
        ]
      }
    ],
    education: [
      {
        school: 'Ashford State University',
        degree: 'B.A. in Business',
        year: '2016'
      }
    ],
    skills: [
      'Customer Advocacy',
      'Customer Retention',
      'Upselling',
      'Account Management',
      'Zendesk',
      'Onboarding',
      'Salesforce'
    ]
  },
  {
    id: 'resume-59',
    name: 'Yuki Nakamura',
    title: 'Team Lead, Customer Success',
    category: 'Customer Success',
    seniority: 'Senior',
    contact: {
      email: 'yuki.nakamura@example.com',
      phone: '(265) 754-1987',
      location: 'Seattle, WA',
      linkedin: 'linkedin.com/in/yukinakamura'
    },
    summary: 'Team Lead, Customer Success with 6+ years of experience in customer success, specializing in zendesk and upselling. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Northline Client Success',
        role: 'Team Lead, Customer Success',
        startDate: 'Jan 2022',
        endDate: 'Present',
        bullets: [
          'Trained and mentored 5 new customer success hires',
          'Managed portfolio of 12+ enterprise accounts worth $12M in ARR',
          'Drove upsell/expansion revenue of $1500K through account growth strategy'
        ]
      },
      {
        company: 'Everbright Support Co.',
        role: 'Customer Success Manager',
        startDate: 'Jan 2020',
        endDate: 'Dec 2022',
        bullets: [
          'Trained and mentored 10 new customer success hires',
          'Improved customer retention rate by 12% through proactive success planning',
          'Built playbooks adopted by a team of 15 CSMs company-wide'
        ]
      }
    ],
    education: [
      {
        school: 'Brookhaven University',
        degree: 'B.S. in Communications',
        year: '2020'
      }
    ],
    skills: [
      'Upselling',
      'Zendesk',
      'Account Management',
      'Salesforce',
      'Customer Retention',
      'Onboarding',
      'Customer Advocacy'
    ]
  },
  {
    id: 'resume-60',
    name: 'Nate Kim',
    title: 'Director of Customer Success',
    category: 'Customer Success',
    seniority: 'Executive',
    contact: {
      email: 'nate.kim@example.com',
      phone: '(657) 812-1797',
      location: 'Denver, CO',
      linkedin: 'linkedin.com/in/natekim'
    },
    summary: 'Director of Customer Success with 13+ years of experience in customer success, specializing in onboarding and account management. Proven track record of delivering measurable results in fast-paced, cross-functional environments.',
    experience: [
      {
        company: 'Clearharbor Customer Group',
        role: 'Director of Customer Success',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: [
          'Maintained customer satisfaction (CSAT) score above 95% for 12 consecutive quarters',
          'Reduced average response time from 10 hours to under 1 hour',
          'Led onboarding program that decreased time-to-value by 45%'
        ]
      },
      {
        company: 'Everbright Support Co.',
        role: 'Senior Customer Success Manager',
        startDate: 'Jan 2020',
        endDate: 'Dec 2024',
        bullets: [
          'Reduced average response time from 3 hours to under 1 hour',
          'Drove upsell/expansion revenue of $1500K through account growth strategy',
          'Trained and mentored 15 new customer success hires'
        ]
      },
      {
        company: 'Northline Client Success',
        role: 'Customer Success Manager',
        startDate: 'Jan 2016',
        endDate: 'Dec 2020',
        bullets: [
          'Led onboarding program that decreased time-to-value by 12%',
          'Maintained customer satisfaction (CSAT) score above 95% for 6 consecutive quarters',
          'Managed portfolio of 25+ enterprise accounts worth $25M in ARR'
        ]
      },
      {
        company: 'Windrow CS Team',
        role: 'Customer Support Specialist',
        startDate: 'Jan 2013',
        endDate: 'Dec 2016',
        bullets: [
          'Maintained customer satisfaction (CSAT) score above 95% for 5 consecutive quarters',
          'Trained and mentored 8 new customer success hires',
          'Improved customer retention rate by 20% through proactive success planning'
        ]
      }
    ],
    education: [
      {
        school: 'Brookhaven University',
        degree: 'B.A. in Business',
        year: '2013'
      }
    ],
    skills: [
      'Upselling',
      'Account Management',
      'Customer Advocacy',
      'Salesforce',
      'Zendesk',
      'Onboarding',
      'Customer Retention'
    ]
  }
];

// Alias for backwards compatibility with any existing imports
export const mockResumes = resumeData;
