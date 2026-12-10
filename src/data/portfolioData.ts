export type SkillCategory = 'all' | 'ai-data' | 'web' | 'tools';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  extendedDetails: string;
  stack: string[];
  githubPlaceholderUrl: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
}

export interface ContactLinkItem {
  id: 'email' | 'github' | 'linkedin';
  label: string;
  placeholderValue: string;
  placeholderHref: string;
  note: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Sanjana',
  program: 'B.Tech in Artificial Intelligence and Machine Learning',
  university: 'Reva University',
  tagline:
    'Engineering student exploring Artificial Intelligence, Machine Learning, and clean web development.',
  heroLead:
    'Undergraduate student at Reva University building foundational skills across Python, data systems, and modern web interfaces.',
  aboutParagraphs: [
    'I am Sanjana, an undergraduate engineering student pursuing a B.Tech in Artificial Intelligence and Machine Learning at Reva University.',
    'With a strong curiosity for technology and intelligent systems, I enjoy learning how machine learning concepts, structured data, and thoughtful web design come together to create useful software.',
    'I am focused on strengthening my programming fundamentals, collaborating on practical student projects, and exploring real-world applications of AI and web technologies.',
  ],
  heroImage: {
    src: '/src/assets/images/hero_ai_architecture_1796376619536.jpg',
    alt: 'Minimalist translucent glass prisms arranged in a geometric network with subtle cobalt refractions',
  },
};

export const OVERVIEW_HIGHLIGHTS = [
  {
    label: 'Degree Program',
    value: 'B.Tech in AI & ML',
  },
  {
    label: 'Institution',
    value: 'Reva University',
  },
  {
    label: 'Core Focus',
    value: 'Python · Web · SQL',
  },
  {
    label: 'Featured Work',
    value: '02 Projects',
  },
];

export const EDUCATION_DETAILS = {
  degree: 'Bachelor of Technology (B.Tech)',
  specialization: 'Artificial Intelligence and Machine Learning',
  institution: 'Reva University',
  focusAreas: [
    'Foundations of Artificial Intelligence and Machine Learning',
    'Programming, Data Structures, and Problem Solving',
    'Database Management with SQL and Web Technologies',
  ],
};

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'ai-data',
    categoryLabel: 'Programming & Data',
    summary:
      'Core language for algorithmic thinking, scripting, and building AI/ML learning workflows.',
  },
  {
    id: 'ai-ml',
    name: 'AI / ML',
    category: 'ai-data',
    categoryLabel: 'Core Specialization',
    summary:
      'Studying machine learning concepts, model fundamentals, and practical intelligent applications.',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'ai-data',
    categoryLabel: 'Data Management',
    summary:
      'Writing structured queries, organizing relational tables, and working with application datasets.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'web',
    categoryLabel: 'Web Structure',
    summary:
      'Authoring clean, semantic markup for accessible and well-structured web pages.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'web',
    categoryLabel: 'Web Styling',
    summary:
      'Designing responsive layouts, typography systems, and clean visual hierarchies across viewports.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'web',
    categoryLabel: 'Interactive Logic',
    summary:
      'Adding interactive client-side behavior, DOM updates, and responsive user flows.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    categoryLabel: 'Version Control',
    summary:
      'Tracking code history, managing repositories, and collaborating cleanly through GitHub workflows.',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'smart-student-companion',
    index: '01',
    title: 'Smart Student Companion',
    subtitle: 'Academic Productivity & AI Concept Project',
    description:
      'A student-focused companion concept designed to help organize academic schedules, study notes, and learning tasks in a clean, distraction-free workspace.',
    extendedDetails:
      'Smart Student Companion brings together everyday study organization with intelligent assistance concepts. Built around the needs of university learners, it emphasizes clear task structuring, quick access to study resources, and an approachable web interface.',
    stack: ['Python', 'HTML', 'CSS', 'JavaScript', 'AI / ML'],
    githubPlaceholderUrl:
      'https://github.com/sanjana-placeholder/smart-student-companion',
    imageSrc: '/src/assets/images/project_student_companion_1796376620677.jpg',
    imageAlt:
      'Minimalist overhead studio photograph of a matte-white digital notebook and geometric desk tools',
    highlights: [
      'Clean study planner and resource organization layout',
      'Designed around everyday student workflows',
      'Placeholder repository link ready for final source code',
    ],
  },
  {
    id: 'my-first-github-project',
    index: '02',
    title: 'My First GitHub Project',
    subtitle: 'Version Control & Foundational Coding Milestone',
    description:
      'An introductory software project created to practice clean repository structure, Git version control workflows, and foundational programming concepts.',
    extendedDetails:
      'My First GitHub Project represents an early hands-on step into collaborative software development. It focuses on organizing project files cleanly, documenting code with clear READMEs, and tracking iterative improvements using Git commits and branches.',
    stack: ['Git', 'HTML', 'CSS', 'JavaScript'],
    githubPlaceholderUrl:
      'https://github.com/sanjanachitragar66/smart-campus-analytics',
  

    imageSrc: '/src/assets/images/project_first_github_1796376621154.jpg',
    imageAlt:
      'Minimalist studio still life of modular anodized silver cubes and an optical glass lens on a drafting surface',
    highlights: [
      'Structured repository layout and README documentation',
      'Hands-on practice with Git commits and version tracking',
      'Placeholder repository link ready for final source code',
    ],
  },
];

export const CONTACT_LINKS: ContactLinkItem[] = [
  {
    id: 'email',
    label: 'Email',
    placeholderValue: 'email@placeholder.com',
    placeholderHref: '#contact-email-placeholder',
    note: 'Placeholder address — replace with your preferred email',
  },
  {
    id: 'github',
    label: 'GitHub',
    placeholderValue: 'github.com/sanjana-placeholder',
    placeholderHref: '#contact-github-placeholder',
    note: 'Placeholder profile — link your GitHub username here',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    placeholderValue: 'linkedin.com/in/sanjana-placeholder',
    placeholderHref: '#contact-linkedin-placeholder',
    note: 'Placeholder profile — link your LinkedIn URL here',
  },
];
