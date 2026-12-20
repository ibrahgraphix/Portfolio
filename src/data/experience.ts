export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  dates: string;
  type: 'internship' | 'founder' | 'earlier';
  bullets: string[];
  tags: string[];
  link?: {
    label: string;
    href: string;
  };
  optionalMetrics?: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  dates: string;
  notes?: string;
}

export const experienceItems: ExperienceItem[] = [
  {
    id: 'flame-university',
    role: 'Full Stack Developer Intern',
    organization: 'FLAME University',
    location: 'Pune, India',
    dates: 'Oct 2025 - Present',
    type: 'internship',
    bullets: [
      'Delivered internal web systems serving university-wide activities and student services, reducing manual coordination overhead for administrative staff.',
      'Collaborated in a cross-functional team to ship production-grade features on an active university platform.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    optionalMetrics: [],
  },
  {
    id: 'innovant-ai',
    role: 'Full Stack Developer Intern',
    organization: 'Innovant.AI',
    location: 'Pune, India',
    dates: 'May 2026 - Sep 2026',
    type: 'internship',
    bullets: [
      'Built a data cleaning and organization pipeline that standardizes raw inputs into reliable, query-ready datasets used by the product team.',
      'Structured ingestion and validation workflows to improve downstream consistency across analytics and application queries.',
    ],
    tags: ['Python', 'PostgreSQL', 'TypeScript', 'Data Pipelines'],
    optionalMetrics: [],
  },
  {
    id: 'peas-and-pods',
    role: 'Full Stack Developer & Selenium Intern',
    organization: 'Peas & Pods',
    location: 'Pune, India',
    dates: 'Jun 2025 - Dec 2025',
    type: 'internship',
    bullets: [
      'Designed and launched websites for multiple NGO and government clients, delivering live products within project timelines.',
      'Implemented automated web testing suites with Selenium and Python to catch regressions and bugs prior to deployment.',
    ],
    tags: ['React', 'JavaScript', 'Selenium', 'Python', 'HTML/CSS'],
    optionalMetrics: [],
  },
  {
    id: 'tas-founder',
    role: 'Freelance Founder & Developer',
    organization: 'Tanzania Apps Solutions (TAS)',
    location: 'Arusha, Tanzania',
    dates: 'Ongoing',
    type: 'founder',
    bullets: [
      'Builds websites, web systems, and mobile apps for Tanzanian businesses, handling discovery, implementation, and launch end to end.',
      'Delivered client sites including Pasho Tours & Safaris, Saheel\'s Barbeque, Jessi Collections, and Gaza Boe.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Supabase', 'Tailwind CSS'],
    link: {
      label: 'Visit TAS website',
      href: 'https://tanzaniaappssolutions.vercel.app',
    },
    optionalMetrics: [],
  },
  {
    id: 'st-jude-visitors',
    role: 'Visitors Department Intern',
    organization: 'The School of St Jude',
    location: 'Arusha, Tanzania',
    dates: 'Oct 2023 - Jul 2024',
    type: 'earlier',
    bullets: [
      'Coordinated visitor logistics and maintained administrative data records for an internationally recognized school.',
      'Planned and executed logistics for high-volume visitor programmes, strengthening communication and operational organization.',
    ],
    tags: ['Operations', 'Data Records', 'Coordination', 'Communication'],
    optionalMetrics: [],
  },
];

export const educationItems: EducationItem[] = [
  {
    id: 'flame-bsc',
    degree: 'BSc Computer Science, Minor in Business Analytics',
    institution: 'FLAME University',
    location: 'Pune, India',
    dates: 'Aug 2024 - Apr 2027',
    notes: 'Combining core software engineering with business analytics to frame systems around practical operational outcomes.',
  },
  {
    id: 'st-jude-alevels',
    degree: 'A-Levels (Economics, Geography, Mathematics)',
    institution: 'The School of St Jude',
    location: 'Arusha, Tanzania',
    dates: 'Jul 2021 - May 2023',
  },
];
