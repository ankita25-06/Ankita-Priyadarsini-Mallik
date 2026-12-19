export type ProjectCategory = 'All' | 'AI & Full-Stack' | 'AI Agents' | 'Full-Stack';

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface CodingProfile {
  id: string;
  platform: string;
  handle: string;
  description: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  focus: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  summary: string;
  details: string;
  tools: string[];
  highlights: string[];
  githubUrl: string;
  motif: 'orbit' | 'waves' | 'grid' | 'arch';
}

export interface InternshipItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  outcomes: string[];
  clients: string[];
}

export const PORTFOLIO_PROFILE = {
  brandName: 'Ankita Mallik',
  displayFirst: 'Ankita',
  displayFull: 'Ankita Priyadarsini Mallik',
  heroStamp: '’26',
  roleLine: 'Software Engineering Intern · Full-Stack & AI Developer',
  tagline:
    'Building full-stack web apps, AI agent workflows, and production client sites with crisp UI engineering and dependable automation.',
  email: 'mallikankitapriyadarsini@gmail.com',
  phone: '+91-8984519558',
  location: 'India · Remote',
  portraitSrc: '/assets/hero_page.png',
  portraitAlt: 'Portrait of Ankita Priyadarsini Mallik',
  aboutPortraitSrc: '/assets/about_page.jpeg',
  aboutPortraitAlt: 'Studio portrait of Ankita Priyadarsini Mallik',
  githubUrl: 'https://github.com/ankita25-06',
  linkedinUrl: 'https://linkedin.com/in/ankita-mallik-22164738a',
  leetcodeUrl: 'https://leetcode.com/u/AnkitaMallik',
  codeforcesUrl: 'https://codeforces.com/profile/Ankita20_07',
  resumeUrl: '/assets/AnkitaMallik_Resume.pdf',
  resumeFileName: 'Ankita_Mallik_Resume.pdf',
  socialLinks: [
    { label: 'GitHub', handle: 'ankita25-06', href: 'https://github.com/ankita25-06' },
    { label: 'LinkedIn', handle: 'ankita-mallik-22164738a', href: 'https://linkedin.com/in/ankita-mallik-22164738a' },
    { label: 'LeetCode', handle: 'AnkitaMallik', href: 'https://leetcode.com/u/AnkitaMallik' },
    { label: 'Codeforces', handle: 'Ankita20_07', href: 'https://codeforces.com/profile/Ankita20_07' },
  ],
};

export const ABOUT_DATA = {
  heading: 'Shipping dependable web products and practical AI-assisted applications.',
  paragraphs: [
    'I am Ankita Priyadarsini Mallik, a software engineering intern and developer working across full-stack web development, AI agents, and production website migrations.',
    'From shipping and debugging 7+ live client sites with Cloudflare Workers, GTM, and GA4 to designing Python/FastAPI AI apps and practicing algorithmic problem solving on LeetCode and Codeforces, I enjoy turning complex ideas into clean, usable software.',
  ],
  details: [
    { label: 'Current Role', value: 'Software Engineering & QA Testing Intern' },
    { label: 'Focus', value: 'Full-Stack Web, AI Agents & Automation' },
    { label: 'Coding Profiles', value: 'LeetCode (AnkitaMallik) · Codeforces (Ankita20_07)' },
    { label: 'Contact', value: '+91-8984519558 · mallikankitapriyadarsini@gmail.com' },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    description: 'Core programming and markup foundations for systems, web interfaces, and algorithmic problem solving.',
    items: ['C', 'C++', 'Python', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'web-tools',
    index: '02',
    title: 'Web & Tools',
    description: 'Production development, deployment workflows, analytics instrumentation, and spreadsheet automation.',
    items: [
      'React.js',
      'FastAPI',
      'WordPress',
      'Cloudflare Workers',
      'Git',
      'GitHub',
      'Google Tag Manager (GTM)',
      'GA4',
      'Google Apps Script',
    ],
  },
  {
    id: 'ai-core',
    index: '03',
    title: 'AI & Core CS',
    description: 'Practical AI agent design, structured tool calling, data handling, and algorithmic fundamentals.',
    items: [
      'AI Agents',
      'LLM Integration & Tool Calling',
      'Pandas',
      'Data Structures & Algorithms (DSA)',
    ],
  },
];

export const CODING_PROFILES: CodingProfile[] = [
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: '@AnkitaMallik',
    description: 'Consistent practice in Data Structures, Algorithms, and problem-solving patterns.',
    href: 'https://leetcode.com/u/AnkitaMallik',
  },
  {
    id: 'codeforces',
    platform: 'Codeforces',
    handle: '@Ankita20_07',
    description: 'Competitive programming contests sharpening speed, logic, and edge-case reasoning.',
    href: 'https://codeforces.com/profile/Ankita20_07',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-qa-swe',
    period: 'Jul 2026 – Present',
    role: 'Software Engineering & QA Testing Intern',
    organization: 'Client Web Development & Automation',
    location: 'Remote',
    summary:
      'Handling end-to-end WordPress builds, static-to-CMS migrations, Cloudflare Workers integrations, GTM/GA4 conversion tracking, Google Apps Script automation pipelines, and frontend UI debugging across 7+ production client sites.',
    focus: 'WordPress · Cloudflare Workers · GTM & GA4 · Google Apps Script · GitHub',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Full-Stack',
  'AI Agents',
  'Full-Stack',
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: 'proj-felinehub',
    index: '01',
    title: 'FelineHub — AI Feline Care & Health Web App',
    category: 'AI & Full-Stack',
    year: '2026',
    role: 'Full-Stack & AI Developer',
    summary:
      'A full-stack cat care platform combining symptom triage, photo-based breed identification, a daily calorie calculator, and an interactive vaccination tracker.',
    details:
      'Built to provide practical everyday feline care guidance inside a single interactive web interface. Combines Python, FastAPI, LLM APIs, and Pandas-backed structured logic for triage workflows, nutrition calculation, and vaccination tracking.',
    tools: ['Python', 'FastAPI', 'LLM APIs', 'Pandas', 'Web Frontend'],
    highlights: [
      'Symptom triage and photo-based breed identification flows.',
      'Daily calorie calculator backed by structured data logic.',
      'Interactive vaccination tracker integrated with AI care guidance.',
    ],
    githubUrl: 'https://github.com/ankita25-06/Felinehub',
    motif: 'orbit',
  },
  {
    id: 'proj-redeye',
    index: '02',
    title: 'Redeye (Flight-Agent) — AI Travel & Flight Assistant',
    category: 'AI Agents',
    year: '2026',
    role: 'AI Agent Developer',
    summary:
      'An AI agent web application that helps users navigate flight queries, compare travel options, and plan trips conversationally.',
    details:
      'Uses Python and LLM tool calling inside a clean conversational web UI so travelers can ask natural questions, inspect flight choices, and organize trip planning steps without jumping across scattered pages.',
    tools: ['AI Agents', 'Python', 'LLM Tool Calling', 'Web UI'],
    highlights: [
      'Conversational flight query handling powered by tool calling.',
      'Guided comparison of travel options inside a clean web interface.',
      'Streamlined end-to-end trip planning workflow.',
    ],
    githubUrl: 'https://github.com/ankita25-06/Flight-agent',
    motif: 'waves',
  },
  {
    id: 'proj-zenith',
    index: '03',
    title: 'Zenith — AI Study Companion',
    category: 'AI Agents',
    year: '2026',
    role: 'AI & Web Developer',
    summary:
      'An AI-assisted study web app supporting structured study workflows, organized notes storage, and timed practice tests including JEE/NEET prep features.',
    details:
      'Designed to bring daily study planning, notes management, and timed mock test practice into one calm, focused environment with AI-supported assistance for learners preparing for demanding exams.',
    tools: ['AI Agents', 'Web Development'],
    highlights: [
      'Structured study workflows tailored for focused daily sessions.',
      'Centralized notes storage with quick access during review.',
      'Timed practice tests including dedicated JEE/NEET preparation features.',
    ],
    githubUrl: 'https://github.com/ankita25-06/Zenith',
    motif: 'grid',
  },
  {
    id: 'proj-pokemon-tcg',
    index: '04',
    title: 'Pokémon TCG AI Battle Arena',
    category: 'Full-Stack',
    year: '2026',
    role: 'Full-Stack & Simulation Developer',
    summary:
      'A battle simulator and AI testing environment inspired by the Pokémon TCG simulation domain.',
    details:
      'Built as an interactive full-stack simulation arena for running and evaluating battles and AI strategies inspired by trading card game mechanics.',
    tools: ['Full-Stack Web', 'AI', 'Simulation'],
    highlights: [
      'Interactive battle simulation environment inspired by Pokémon TCG.',
      'Structured setup for testing and comparing AI decision behavior.',
      'Clean full-stack web interface built for repeatable match evaluation.',
    ],
    githubUrl: 'https://github.com/ankita25-06/PTCG-game',
    motif: 'arch',
  },
];

export const INTERNSHIP_ITEMS: InternshipItem[] = [
  {
    id: 'intern-swe-qa',
    period: 'Jul 2026 – Present',
    role: 'Software Engineering & QA Testing Intern',
    company: 'Client Web Development & Automation',
    location: 'Remote',
    summary:
      'Building, migrating, debugging, and instrumenting production client websites while maintaining reliable analytics and lead-capture automation pipelines.',
    outcomes: [
      'Converted static HTML websites into custom WordPress builds and handled end-to-end site migrations, GitHub-based deployments, Cloudflare Workers integrations, and frontend UI debugging across 7+ production client sites.',
      'Configured Google Tag Manager (GTM) and GA4 conversion event tracking, and built lead-capture forms with SEO/Open Graph optimizations for Lumn Lab.',
      'Audited Google Apps Script pipelines syncing web form submissions to Google Sheets with automated email triggers for Muse & Masterpiece.',
    ],
    clients: ['United', 'Crazy Virality', 'Sonal Bhatia', 'Blueprint Advisory', 'Vaatnovepar', 'Lumn Lab', 'Muse & Masterpiece'],
  },
];
