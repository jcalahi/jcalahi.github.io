// All of the site's content lives here. Edit this file to update your CV site.

export type Evidence = {
  company: string;
  text: string;
  skills: SkillId[];
};

export type Win = {
  before: string;
  after: string;
  note: string;
};

export type Stat = {
  value: string;
  label: string;
};

/** The picture on a case study card. Each type lists the data it needs. */
export type Visual =
  | { type: 'build-bars'; before: string; after: string; afterPercent: number }
  | { type: 'themes' }
  | { type: 'flow'; steps: string[] }
  /** `image` is a path under /public, e.g. '/work/ai-app.png'. Without it, a placeholder is shown. */
  | { type: 'screenshot'; image?: string; alt: string };

export type CaseStudy = {
  tag: string;
  title: string;
  /** Leave out problem or result to hide that line on the card. */
  problem?: string;
  did: string;
  result?: string;
  visual: Visual;
  featured?: boolean;
  /** Drafts stay in this file but are not shown on the site. */
  draft?: boolean;
  links: { label: string; href: string }[];
};

export type Job = {
  dates: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
};

export type Course = {
  title: string;
  by: string;
};

export const profile = {
  name: 'Julius Calahi',
  title: 'Software Engineer',
  location: 'Philippines · Remote across time zones · Open to relocation',
  stack: ['React', 'TypeScript', 'Node.js', 'Go', 'Python', 'FastAPI'],
  summary:
    '12+ years building and scaling products across healthcare, digital infrastructure, data centers, fintech and cloud security. Strong in React and TypeScript, with backend work in Node.js and Go. Now expanding into AI engineering with Python, FastAPI, RAG and agents.',
  email: 'juliuscalahi@icloud.com',
  cvPdf: '/julius-calahi-cv.pdf',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/julius-c-2a07a1110/' },
    { label: 'GitHub', href: 'https://github.com/jcalahi' },
    { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~0132795a0b741ae804' },
  ],
  education: {
    course: 'Computer Science',
    school: 'AMA Computer College, Makati City, Philippines',
    dates: '1998 – 2003',
    note: '4th year undergraduate, degree not completed',
  },
  availability: 'Comfortable with async collaboration and flexible hours across time zones. Open to relocation and work authorization discussions.',
};

export const wins: Win[] = [
  { before: '6–8 min', after: '1–2 min builds', note: 'Skyhawk Security · Webpack to Rspack, lower CI costs' },
  { before: 'JavaScript', after: 'TypeScript', note: 'Skyhawk Security · better type safety, fewer type-related bugs' },
  { before: 'Legacy apps', after: 'micro frontends', note: 'Equinix · across 3 products' },
];

/** Skill groups, in the order they appear on the page. */
export const skillGroups = ['Frontend', 'Backend', 'AI engineering', 'Tooling & quality'] as const;

export type SkillGroup = (typeof skillGroups)[number];

export const skills = [
  { id: 'react', label: 'React', group: 'Frontend' },
  { id: 'ts', label: 'TypeScript', group: 'Frontend' },
  { id: 'mfe', label: 'Micro frontends', group: 'Frontend' },
  { id: 'lib', label: 'Component libraries', group: 'Frontend' },
  { id: 'a11y', label: 'Accessibility', group: 'Frontend' },
  { id: 'ng', label: 'AngularJS', group: 'Frontend' },
  { id: 'go', label: 'Go', group: 'Backend' },
  { id: 'node', label: 'Node.js', group: 'Backend' },
  { id: 'py', label: 'Python & FastAPI', group: 'Backend' },
  { id: 'llm', label: 'LLM apps & RAG', group: 'AI engineering' },
  { id: 'agents', label: 'AI agents & MCP', group: 'AI engineering' },
  { id: 'ai', label: 'AI-assisted dev', group: 'AI engineering' },
  { id: 'build', label: 'Webpack → Rspack', group: 'Tooling & quality' },
  { id: 'test', label: 'Testing', group: 'Tooling & quality' },
  { id: 'sec', label: 'Security upkeep', group: 'Tooling & quality' },
] as const satisfies readonly { id: string; label: string; group: SkillGroup }[];

export type Skill = (typeof skills)[number];
export type SkillId = Skill['id'];

export const evidence: Evidence[] = [
  { company: 'Skyhawk Security', text: 'Led the end-to-end light and dark theme system across the product', skills: ['react'] },
  { company: 'Skyhawk Security', text: 'Led the JavaScript-to-TypeScript migration, cutting type-related bugs', skills: ['ts', 'react'] },
  { company: 'Skyhawk Security', text: 'Migrated Webpack to Rspack, cutting builds from 6–8 minutes to 1–2 and lowering CI costs', skills: ['build'] },
  { company: 'Skyhawk Security', text: 'Built Go backend services to support new product features', skills: ['go'] },
  { company: 'Skyhawk Security', text: 'Upgraded dependencies to remediate security vulnerabilities', skills: ['sec'] },
  { company: 'Regent · YouTrip', text: 'Built card and payment transaction flows for a fintech product', skills: ['react', 'ts'] },
  { company: 'Regent · YouTrip', text: 'Introduced unit testing and exceeded coverage targets', skills: ['test', 'ts'] },
  { company: 'Dealtale', text: 'Built an ML-powered UI for creating and editing predictive models', skills: ['react'] },
  { company: 'Dealtale', text: 'Built Reports and Journey Analytics for campaign tracking', skills: ['react', 'node'] },
  { company: 'Dealtale', text: 'Built reconnect APIs that made third-party integrations more reliable', skills: ['node'] },
  { company: 'Dealtale', text: 'Added backend API unit tests and Cypress end-to-end coverage', skills: ['test', 'node'] },
  { company: 'Equinix', text: 'Migrated legacy apps to micro frontends across 3 products', skills: ['mfe', 'react'] },
  { company: 'Equinix', text: 'Built a shared React component library used across teams', skills: ['lib', 'react'] },
  { company: 'Equinix', text: 'Built Node.js API routes and configuration', skills: ['node'] },
  { company: 'Philus Tech', text: 'Built reusable Salesforce Lightning components in React', skills: ['lib', 'react'] },
  { company: 'Philus Tech', text: 'Built a Survey and Billing app inside the Salesforce mobile app', skills: ['react'] },
  { company: 'RCG · Disney', text: 'Reworked the Disney Institute and Disney Youth websites for performance and usability', skills: ['ng'] },
  { company: 'RCG Global Services', text: 'Validated navigation and content with the JAWS screen reader', skills: ['a11y'] },
  { company: 'RCG Global Services', text: 'Raised unit test coverage to a 90% target', skills: ['test'] },
  { company: 'Optum', text: 'Started full-time as a web developer, working in AngularJS and JavaScript', skills: ['ng'] },
  { company: 'Current focus', text: 'Expanding backend work into Python and FastAPI', skills: ['py'] },
  { company: 'Coursework', text: 'AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents', skills: ['llm', 'agents'] },
  { company: 'Coursework', text: 'AI Engineer Agentic Track: The Complete Agent and MCP Course', skills: ['agents'] },
  { company: 'Coursework', text: 'AI Coder: Complete Claude Code & Coding Agents Course', skills: ['ai'] },
  { company: 'Daily workflow', text: 'Ships faster with Cursor, Claude Code and Codex', skills: ['ai'] },
];

export const stats: Stat[] = [
  { value: '12+', label: 'years shipping production code' },
  { value: '5', label: 'industries, from healthcare to cloud security' },
  { value: '3', label: 'products moved to micro frontends at Equinix' },
];

export const caseStudies: CaseStudy[] = [
  {
    tag: 'Skyhawk Security · Build tooling',
    title: 'Webpack → Rspack migration',
    problem: 'Every build took 6–8 minutes, and CI costs reflected it.',
    did: 'Moved the build from Webpack to Rspack.',
    result: 'Builds now finish in 1–2 minutes, and CI costs less to run.',
    visual: {
      type: 'build-bars',
      before: '6–8 min',
      after: '1–2 min',
      afterPercent: 21, // midpoints: 1.5 of 7 minutes
    },
    links: [],
  },
  {
    tag: 'Skyhawk Security · Frontend',
    title: 'System-wide light and dark themes',
    // TODO: add `problem` (what made theming hard) and `result` (screens covered, customer response)
    did: 'Led the end-to-end implementation of light and dark themes across the product.',
    visual: { type: 'themes' },
    links: [],
  },
  {
    tag: 'Dealtale · ML product UI',
    title: 'Predictive model builder',
    draft: true, // TODO: fill in the brackets below, then remove this line
    problem: '[Who needed to build models, and what was hard before]', // TODO
    did: 'Built an ML-powered UI for creating and editing predictive models.',
    result: '[Usage, time saved, or customers onboarded]', // TODO
    visual: {
      type: 'flow',
      steps: ['Pick data', 'Choose target', 'Configure model', 'Predictions'], // TODO: match the real flow
    },
    links: [],
  },
  {
    tag: 'Side project · AI application',
    title: '[Your AI project name]', // TODO
    draft: true, // TODO: fill in the brackets below, then remove this line
    problem: '[The real problem it solves, and for whom]',
    did: '[e.g. React + TypeScript front end, FastAPI back end, LLM calls, retrieval, evals]',
    result: '[Live demo, users, or what you learned]',
    visual: { type: 'screenshot', alt: 'Screenshot of the AI app' },
    featured: true,
    links: [
      { label: 'Live demo', href: '' }, // TODO
      { label: 'GitHub', href: '' }, // TODO
    ],
  },
];

export const jobs: Job[] = [
  {
    dates: 'May 2024 – Oct 2026',
    role: 'Software Engineer',
    company: 'Skyhawk Security',
    location: 'Remote · Israel',
    highlights: [
      'Migrated Webpack to Rspack, cutting build times from 6–8 minutes to 1–2 and reducing CI costs',
      'Led the JavaScript-to-TypeScript migration, improving type safety and reducing type-related bugs',
      'Developed Go backend services to support new product features',
      'Led the end-to-end implementation of system-wide light and dark themes',
      'Upgraded dependencies to address security vulnerabilities and reduce technical debt',
      'Collaborated with Product and Design to deliver features and improve user experience',
      'Took part in code reviews, promoting quality and maintainability',
    ],
  },
  {
    dates: 'Oct 2023 – May 2024',
    role: 'Software Engineer II',
    company: 'Regent Business Proc.',
    location: 'Remote · Singapore',
    highlights: [
      'Built features for card and payment transaction flows',
      'Introduced unit testing, exceeding required coverage targets',
      'Maintained the YouTrip Singapore and Thailand public websites using Elementor',
    ],
  },
  {
    dates: 'Dec 2020 – Aug 2023',
    role: 'Senior Software Engineer',
    company: 'Dealtale',
    location: 'Remote · Israel',
    highlights: [
      'Built an ML-powered UI for creating and editing predictive models',
      'Built Reports and Journey Analytics for campaign tracking',
      'Built reconnect APIs, improving third-party integration reliability',
      'Added backend API unit tests and Cypress end-to-end coverage',
    ],
  },
  {
    dates: 'Jun 2020 – Mar 2021',
    role: 'Staff Software Engineer',
    company: 'Equinix',
    location: 'On-site · Singapore',
    highlights: [
      'Migrated legacy apps to a micro frontend architecture across 3 products',
      'Built a shared React component library used across teams',
      'Built Node.js API routes and configuration',
    ],
  },
  {
    dates: 'Sep 2018 – Jun 2020',
    role: 'Senior Software Engineer',
    company: 'APAR Tech',
    location: 'On-site · Singapore',
    highlights: [
      'Contracted to Equinix, working on the same scope as the role above',
    ],
  },
  {
    dates: 'Jan 2018 – Sep 2018',
    role: 'Senior Software Engineer',
    company: 'Philus Tech',
    location: 'On-site · Philippines',
    highlights: [
      'Built a Survey and Billing app inside the Salesforce mobile app for a U.S. startup',
      'Built reusable Salesforce Lightning (SLDS) components in React',
      'Significantly increased unit test coverage',
    ],
  },
  {
    dates: 'Oct 2016 – Jan 2018',
    role: 'Web Developer II',
    company: 'RCG Global Services',
    location: 'On-site · Philippines',
    highlights: [
      'Reworked the Disney Institute and Disney Youth websites for performance and usability',
      'Validated with the JAWS screen reader that content and navigation worked for screen reader users',
      'Increased unit test coverage to a 90% target',
    ],
  },
  {
    dates: 'Sep 2016 – Oct 2016',
    role: 'Application Developer I',
    company: 'Optum',
    location: 'On-site · Philippines',
    highlights: [
      'Refactored code to improve performance and scalability',
      'Received the Diamond Recognition Award for clean, efficient code',
    ],
  },
  {
    dates: 'Nov 2014 – Sep 2016',
    role: 'Associate Application Developer',
    company: 'Optum',
    location: 'On-site · Philippines',
    highlights: [
      'Started full-time as a web developer, working in AngularJS and JavaScript',
    ],
  },
];

export const courses: Course[] = [
  { title: 'AI Coder: Complete Claude Code & Coding Agents Course', by: 'Ed Donner, Ligency (Udemy)' },
  { title: 'AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents', by: 'Ed Donner, Ligency (Udemy)' },
  { title: 'AI Engineer Agentic Track: The Complete Agent and MCP Course', by: 'Ed Donner, Ligency (Udemy)' },
];
