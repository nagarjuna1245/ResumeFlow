/**
 * Configurable local keyword dictionary with canonical names, categories, and aliases.
 * Used for Mode A (General Resume Analysis) and Mode B (Job Description Matching).
 */

export const KEYWORD_CATEGORIES = {
  LANGUAGES: 'Programming Languages',
  FRONTEND: 'Frontend & UI',
  BACKEND: 'Backend & APIs',
  DATABASES: 'Databases & Data',
  CLOUD_DEVOPS: 'Cloud & DevOps',
  TOOLS: 'Tools & Testing',
  DOMAIN: 'Domain & Methodologies',
  SOFT_SKILLS: 'Soft Skills',
};

/**
 * Each entry: { canonical, category, aliases: string[], related?: string[] }
 */
export const KEYWORD_DICTIONARY = [
  // Programming Languages
  { canonical: 'JavaScript', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['javascript', 'js', 'ecmascript', 'es6'], related: ['TypeScript', 'Node.js'] },
  { canonical: 'TypeScript', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['typescript', 'ts'], related: ['JavaScript'] },
  { canonical: 'Python', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['python', 'python3', 'py'], related: ['Django', 'FastAPI', 'Flask'] },
  { canonical: 'Java', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['java', 'java 8', 'java 17', 'jdk'], related: ['Spring Boot'] },
  { canonical: 'C++', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['c++', 'cpp'], related: ['C'] },
  { canonical: 'C#', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['c#', 'csharp', '.net', 'dotnet'], related: [] },
  { canonical: 'Go', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['golang', 'go language'], related: [] },
  { canonical: 'SQL', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['sql', 't-sql', 'pl/sql'], related: ['PostgreSQL', 'MySQL'] },
  { canonical: 'HTML', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['html', 'html5'], related: ['CSS'] },
  { canonical: 'CSS', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['css', 'css3', 'scss', 'sass'], related: ['HTML', 'Tailwind CSS'] },
  { canonical: 'PHP', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['php'], related: [] },
  { canonical: 'Ruby', category: KEYWORD_CATEGORIES.LANGUAGES, aliases: ['ruby', 'ruby on rails', 'rails'], related: [] },

  // Frontend & UI
  { canonical: 'React.js', category: KEYWORD_CATEGORIES.FRONTEND, aliases: ['react', 'reactjs', 'react.js', 'react 18'], related: ['Next.js', 'Redux', 'JavaScript'] },
  { canonical: 'Next.js', category: KEYWORD_CATEGORIES.FRONTEND, aliases: ['next.js', 'nextjs'], related: ['React.js'] },
  { canonical: 'Vue.js', category: KEYWORD_CATEGORIES.FRONTEND, aliases: ['vue', 'vuejs', 'vue.js'], related: ['JavaScript'] },
  { canonical: 'Angular', category: KEYWORD_CATEGORIES.FRONTEND, aliases: ['angular', 'angularjs'], related: ['TypeScript'] },
  { canonical: 'Tailwind CSS', category: KEYWORD_CATEGORIES.FRONTEND, aliases: ['tailwind', 'tailwindcss', 'tailwind css'], related: ['CSS'] },
  { canonical: 'Redux', category: KEYWORD_CATEGORIES.FRONTEND, aliases: ['redux', 'redux toolkit'], related: ['React.js'] },
  { canonical: 'Figma', category: KEYWORD_CATEGORIES.FRONTEND, aliases: ['figma'], related: ['UI/UX Design', 'Design Systems'] },
  { canonical: 'UI/UX Design', category: KEYWORD_CATEGORIES.FRONTEND, aliases: ['ui/ux', 'ui ux', 'ux design', 'ui design', 'user experience'], related: ['Figma'] },
  { canonical: 'Accessibility', category: KEYWORD_CATEGORIES.FRONTEND, aliases: ['accessibility', 'a11y', 'wcag'], related: ['HTML'] },
  { canonical: 'Responsive Design', category: KEYWORD_CATEGORIES.FRONTEND, aliases: ['responsive design', 'responsive web design', 'mobile-first'], related: ['CSS'] },

  // Backend & APIs
  { canonical: 'Node.js', category: KEYWORD_CATEGORIES.BACKEND, aliases: ['node.js', 'nodejs', 'node js'], related: ['Express.js', 'JavaScript'] },
  { canonical: 'Express.js', category: KEYWORD_CATEGORIES.BACKEND, aliases: ['express', 'expressjs', 'express.js'], related: ['Node.js'] },
  { canonical: 'Django', category: KEYWORD_CATEGORIES.BACKEND, aliases: ['django'], related: ['Python'] },
  { canonical: 'Flask', category: KEYWORD_CATEGORIES.BACKEND, aliases: ['flask'], related: ['Python'] },
  { canonical: 'FastAPI', category: KEYWORD_CATEGORIES.BACKEND, aliases: ['fastapi', 'fast api'], related: ['Python'] },
  { canonical: 'Spring Boot', category: KEYWORD_CATEGORIES.BACKEND, aliases: ['spring boot', 'spring'], related: ['Java'] },
  { canonical: 'REST APIs', category: KEYWORD_CATEGORIES.BACKEND, aliases: ['rest', 'rest api', 'rest apis', 'restful', 'restful apis'], related: ['GraphQL', 'Node.js'] },
  { canonical: 'GraphQL', category: KEYWORD_CATEGORIES.BACKEND, aliases: ['graphql'], related: ['REST APIs'] },
  { canonical: 'Microservices', category: KEYWORD_CATEGORIES.BACKEND, aliases: ['microservices', 'microservice architecture'], related: ['Docker', 'Kubernetes'] },

  // Databases & Data
  { canonical: 'MongoDB', category: KEYWORD_CATEGORIES.DATABASES, aliases: ['mongodb', 'mongo'], related: ['NoSQL'] },
  { canonical: 'PostgreSQL', category: KEYWORD_CATEGORIES.DATABASES, aliases: ['postgresql', 'postgres'], related: ['SQL'] },
  { canonical: 'MySQL', category: KEYWORD_CATEGORIES.DATABASES, aliases: ['mysql'], related: ['SQL'] },
  { canonical: 'Redis', category: KEYWORD_CATEGORIES.DATABASES, aliases: ['redis'], related: [] },
  { canonical: 'Firebase', category: KEYWORD_CATEGORIES.DATABASES, aliases: ['firebase', 'firestore'], related: [] },
  { canonical: 'Power BI', category: KEYWORD_CATEGORIES.DATABASES, aliases: ['power bi', 'powerbi'], related: ['Tableau', 'SQL'] },
  { canonical: 'Tableau', category: KEYWORD_CATEGORIES.DATABASES, aliases: ['tableau'], related: ['Power BI', 'SQL'] },
  { canonical: 'Excel', category: KEYWORD_CATEGORIES.DATABASES, aliases: ['excel', 'microsoft excel'], related: ['Data Analysis'] },
  { canonical: 'Data Analysis', category: KEYWORD_CATEGORIES.DATABASES, aliases: ['data analysis', 'data analytics'], related: ['SQL', 'Python', 'Excel'] },
  { canonical: 'Machine Learning', category: KEYWORD_CATEGORIES.DATABASES, aliases: ['machine learning', 'ml', 'scikit-learn', 'tensorflow', 'pytorch'], related: ['Python'] },

  // Cloud & DevOps
  { canonical: 'AWS', category: KEYWORD_CATEGORIES.CLOUD_DEVOPS, aliases: ['aws', 'amazon web services', 'ec2', 's3', 'lambda'], related: ['Docker', 'Cloud Computing'] },
  { canonical: 'Azure', category: KEYWORD_CATEGORIES.CLOUD_DEVOPS, aliases: ['azure', 'microsoft azure'], related: ['AWS'] },
  { canonical: 'GCP', category: KEYWORD_CATEGORIES.CLOUD_DEVOPS, aliases: ['gcp', 'google cloud', 'google cloud platform'], related: ['AWS'] },
  { canonical: 'Docker', category: KEYWORD_CATEGORIES.CLOUD_DEVOPS, aliases: ['docker', 'containers', 'containerization'], related: ['Kubernetes', 'CI/CD'] },
  { canonical: 'Kubernetes', category: KEYWORD_CATEGORIES.CLOUD_DEVOPS, aliases: ['kubernetes', 'k8s'], related: ['Docker'] },
  { canonical: 'CI/CD', category: KEYWORD_CATEGORIES.CLOUD_DEVOPS, aliases: ['ci/cd', 'cicd', 'github actions', 'jenkins', 'gitlab ci'], related: ['Git', 'Docker'] },
  { canonical: 'Linux', category: KEYWORD_CATEGORIES.CLOUD_DEVOPS, aliases: ['linux', 'unix', 'bash'], related: [] },
  { canonical: 'Terraform', category: KEYWORD_CATEGORIES.CLOUD_DEVOPS, aliases: ['terraform', 'infrastructure as code', 'iac'], related: ['AWS'] },

  // Tools & Testing
  { canonical: 'Git', category: KEYWORD_CATEGORIES.TOOLS, aliases: ['git', 'version control'], related: ['GitHub'] },
  { canonical: 'GitHub', category: KEYWORD_CATEGORIES.TOOLS, aliases: ['github'], related: ['Git'] },
  { canonical: 'Jest', category: KEYWORD_CATEGORIES.TOOLS, aliases: ['jest', 'vitest', 'unit testing'], related: ['JavaScript', 'React.js'] },
  { canonical: 'Cypress', category: KEYWORD_CATEGORIES.TOOLS, aliases: ['cypress', 'playwright', 'selenium'], related: ['Jest'] },
  { canonical: 'Jira', category: KEYWORD_CATEGORIES.TOOLS, aliases: ['jira', 'confluence'], related: ['Agile'] },
  { canonical: 'Postman', category: KEYWORD_CATEGORIES.TOOLS, aliases: ['postman'], related: ['REST APIs'] },
  { canonical: 'Salesforce', category: KEYWORD_CATEGORIES.TOOLS, aliases: ['salesforce', 'crm'], related: [] },

  // Domain & Methodologies
  { canonical: 'Agile', category: KEYWORD_CATEGORIES.DOMAIN, aliases: ['agile', 'scrum', 'kanban'], related: ['Jira'] },
  { canonical: 'System Design', category: KEYWORD_CATEGORIES.DOMAIN, aliases: ['system design', 'distributed systems', 'architecture'], related: ['Microservices'] },
  { canonical: 'SEO', category: KEYWORD_CATEGORIES.DOMAIN, aliases: ['seo', 'search engine optimization'], related: ['Google Analytics'] },
  { canonical: 'Google Analytics', category: KEYWORD_CATEGORIES.DOMAIN, aliases: ['google analytics', 'ga4'], related: ['SEO'] },
  { canonical: 'Product Management', category: KEYWORD_CATEGORIES.DOMAIN, aliases: ['product management', 'product roadmap', 'product strategy'], related: ['Agile'] },
  { canonical: 'Project Management', category: KEYWORD_CATEGORIES.DOMAIN, aliases: ['project management', 'pmp', 'stakeholder management'], related: ['Agile'] },

  // Soft Skills
  { canonical: 'Leadership', category: KEYWORD_CATEGORIES.SOFT_SKILLS, aliases: ['leadership', 'team leadership', 'mentoring', 'mentorship'], related: [] },
  { canonical: 'Communication', category: KEYWORD_CATEGORIES.SOFT_SKILLS, aliases: ['communication', 'cross-functional collaboration', 'stakeholder communication'], related: [] },
  { canonical: 'Problem Solving', category: KEYWORD_CATEGORIES.SOFT_SKILLS, aliases: ['problem solving', 'problem-solving', 'troubleshooting', 'debugging'], related: [] },
  { canonical: 'Collaboration', category: KEYWORD_CATEGORIES.SOFT_SKILLS, aliases: ['collaboration', 'teamwork', 'cross-functional'], related: [] },
];

