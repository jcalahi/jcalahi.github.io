// All of the site's content lives here. Edit this file to update your CV site.

export type SkillGroup = 'Frontend' | 'Backend' | 'Tooling & quality';

export type Skill = {
  id: string;
  label: string;
  group: SkillGroup;
};

export type Evidence = {
  company: string;
  text: string;
  skills: string[]; // Skill ids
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

export type CaseVisual = 'build-bars' | 'themes' | 'flow' | 'screenshot';

export type CaseStudy = {
  tag: string;
  title: string;
  problem: string;
  did: string;
  result: string;
  visual: CaseVisual;
  /** For visual 'flow': the steps shown in the diagram. */
  flow?: string[];
  /** For visual 'build-bars': the before and after labels. */
  bars?: { before: string; after: string };
  /** For visual 'screenshot': an image path under /public, e.g. '/work/ai-app.png'. */
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  links: { label: string; href: string }[];
};

export type Job = {
  dates: string;
  role: string;
  company: string;
  location: string;
};

export const profile = {
  name: 'Julius Calahi',
  title: 'Software Engineer',
  location: 'Philippines · Remote across time zones · Open to relocation',
  stack: ['React', 'TypeScript', 'Node.js', 'Python', 'Go'],
  summary:
    'Full-stack engineer growing into AI application engineering. 12+ years building React and TypeScript products across healthcare, data centers, fintech and cloud security, now with Python and FastAPI on the backend and Cursor, Claude Code and Codex in my daily work.',
  email: 'juliuscalahi@icloud.com',
  cvPdf: '/julius-calahi-cv.pdf',
  siteUrl: 'https://jcalahi.github.io',
  links: {
    github: 'https://github.com/jcalahi',
    linkedin: 'https://www.linkedin.com/in/julius-c-2a07a1110/',
    upwork: 'https://www.upwork.com/freelancers/~0132795a0b741ae804',
  },
  education: 'Computer Science, AMA Computer College, Makati (4th year, not completed)',
  availability: 'Comfortable with async collaboration and flexible hours across time zones.',
};

export const wins: Win[] = [
  { before: 'JavaScript', after: 'TypeScript', note: 'Skyhawk Security · fewer type-related bugs' },
  { before: 'Webpack', after: 'Rspack', note: 'Skyhawk Security · faster builds, lower CI costs' },
  { before: 'Legacy apps', after: 'micro frontends', note: 'Equinix · across 3 products' },
];

export const skills: Skill[] = [
  { id: 'react', label: 'React', group: 'Frontend' },
  { id: 'ts', label: 'TypeScript', group: 'Frontend' },
  { id: 'mfe', label: 'Micro frontends', group: 'Frontend' },
  { id: 'lib', label: 'Component libraries', group: 'Frontend' },
  { id: 'a11y', label: 'Accessibility', group: 'Frontend' },
  { id: 'go', label: 'Go', group: 'Backend' },
  { id: 'node', label: 'Node.js', group: 'Backend' },
  { id: 'py', label: 'Python', group: 'Backend' },
  { id: 'build', label: 'Webpack → Rspack', group: 'Tooling & quality' },
  { id: 'test', label: 'Testing', group: 'Tooling & quality' },
  { id: 'sec', label: 'Security upkeep', group: 'Tooling & quality' },
  { id: 'ai', label: 'AI-assisted dev', group: 'Tooling & quality' },
];

export const evidence: Evidence[] = [
  { company: 'Skyhawk Security', text: 'Led the end-to-end light and dark theme system across the product', skills: ['react'] },
  { company: 'Skyhawk Security', text: 'Led the JavaScript-to-TypeScript migration, cutting type-related bugs', skills: ['ts', 'react'] },
  { company: 'Skyhawk Security', text: 'Migrated Webpack to Rspack, significantly reducing build times and CI costs', skills: ['build'] },
  { company: 'Skyhawk Security', text: 'Built Go backend services to support new product features', skills: ['go'] },
  { company: 'Skyhawk Security', text: 'Expanding backend work into Python and FastAPI', skills: ['py'] },
  { company: 'Skyhawk Security', text: 'Upgraded dependencies to remediate security vulnerabilities', skills: ['sec'] },
  { company: 'Regent · YouTrip', text: 'Built card and payment transaction flows for a fintech product', skills: ['react', 'ts'] },
  { company: 'Regent · YouTrip', text: 'Introduced unit testing and exceeded coverage targets', skills: ['test', 'ts'] },
  { company: 'Dealtale', text: 'Built an ML-powered UI for creating and editing predictive models', skills: ['react'] },
  { company: 'Dealtale', text: 'Built Reports and Journey Analytics for campaign tracking', skills: ['react', 'node'] },
  { company: 'Dealtale', text: 'Built reconnect APIs that made third-party integrations more reliable', skills: ['node'] },
  { company: 'Dealtale', text: 'Worked across a React, Node.js and Python stack', skills: ['py'] },
  { company: 'Dealtale', text: 'Added backend API unit tests and Cypress end-to-end coverage', skills: ['test', 'node'] },
  { company: 'Equinix', text: 'Migrated legacy apps to micro frontends across 3 products', skills: ['mfe', 'react'] },
  { company: 'Equinix', text: 'Built a shared React component library used across teams', skills: ['lib', 'react'] },
  { company: 'Equinix', text: 'Built Node.js API routes and configuration', skills: ['node'] },
  { company: 'Philus Tech', text: 'Built reusable Salesforce Lightning components in React', skills: ['lib', 'react'] },
  { company: 'RCG · Disney Institute', text: 'Validated navigation and content with the JAWS screen reader', skills: ['a11y'] },
  { company: 'RCG · Disney Institute', text: 'Raised unit test coverage to a 90% target', skills: ['test'] },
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
    problem: 'Slow builds and rising CI costs.',
    did: 'Moved the build from Webpack to Rspack.',
    result: '[Build time before → after, CI cost saved]', // TODO
    visual: 'build-bars',
    bars: { before: '[before]', after: '[after]' }, // TODO: e.g. '~4 min', '~1 min'
    links: [],
  },
  {
    tag: 'Skyhawk Security · Frontend',
    title: 'System-wide light and dark themes',
    problem: '[What made theming the product hard]', // TODO
    did: 'Led the end-to-end implementation of light and dark themes across the product.',
    result: '[Screens covered, user or customer response]', // TODO
    visual: 'themes',
    links: [],
  },
  {
    tag: 'Dealtale · ML product UI',
    title: 'Predictive model builder',
    problem: '[Who needed to build models, and what was hard before]', // TODO
    did: 'Built an ML-powered UI for creating and editing predictive models.',
    result: '[Usage, time saved, or customers onboarded]', // TODO
    visual: 'flow',
    flow: ['Pick data', 'Choose target', 'Configure model', 'Predictions'], // TODO: match the real flow
    links: [],
  },
  {
    tag: 'Side project · AI application',
    title: '[Your AI project name]', // TODO
    problem: '[The real problem it solves, and for whom]',
    did: '[e.g. React + TypeScript front end, FastAPI back end, LLM calls, retrieval, evals]',
    result: '[Live demo, users, or what you learned]',
    visual: 'screenshot',
    imageAlt: 'Screenshot of the AI app',
    featured: true,
    links: [
      { label: 'Live demo', href: '' }, // TODO
      { label: 'GitHub', href: '' }, // TODO
    ],
  },
];

export const jobs: Job[] = [
  { dates: 'May 2024 – Oct 2026', role: 'Software Engineer', company: 'Skyhawk Security', location: 'Remote · Israel' },
  { dates: 'Oct 2023 – May 2024', role: 'Software Engineer II', company: 'Regent Business Proc.', location: 'Remote · Singapore' },
  { dates: 'Dec 2020 – Aug 2023', role: 'Senior Software Engineer', company: 'Dealtale', location: 'Remote · Israel' },
  { dates: 'Jun 2020 – Mar 2021', role: 'Staff Software Engineer', company: 'Equinix', location: 'Singapore' },
  { dates: 'Sep 2018 – Jun 2020', role: 'Senior Software Engineer', company: 'APAR Tech, contracted to Equinix', location: 'Singapore' },
  { dates: 'Jan 2018 – Sep 2018', role: 'Senior Software Engineer', company: 'Philus Tech', location: 'Philippines' },
  { dates: 'Oct 2016 – Jan 2018', role: 'Web Developer II', company: 'RCG Global Services', location: 'Philippines' },
  { dates: 'Nov 2014 – Oct 2016', role: 'Application Developer', company: 'Optum · Diamond Recognition Award', location: 'Philippines' },
];
