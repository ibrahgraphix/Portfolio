export const siteConfig = {
  name: 'Ibrahim Shelukindo',
  shortMark: 'IS',
  title: 'Full Stack Developer',
  roleSubtitle: 'Computer Science student, Business Analytics minor',
  availabilityText: 'Open to internship and graduate roles',
  location: 'Arusha, Tanzania (currently studying in Pune, India)',
  locationShort: 'Arusha, Tanzania & Pune, India',
  email: 'ibrahimshelukindo32@gmail.com',
  phone: '+255626178632',
  phoneDisplay: '+255 626 178 632',
  whatsappUrl: 'https://wa.me/255626178632',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://ibrahim-shelukindo.vercel.app',
  cvPath: '/Ibrahim_Shelukindo_CV.pdf',
  profileImagePath: '/src/assets/images/ibrah.jpeg',
  social: {
    github: 'https://github.com/ibrahgraphix',
    linkedin: 'https://www.linkedin.com/in/ibrahim-shelukindo-a8a496225',
  },
  languages: ['English (fluent)', 'Swahili (native)'],
  tas: {
    name: 'Tanzania Apps Solutions (TAS)',
    shortName: 'TAS',
    website: 'https://tanzaniaappssolutions.vercel.app',
    instagramHandle: '@tanzania_apps_solutions',
    instagramUrl: 'https://www.instagram.com/tanzania_apps_solutions/',
    summary:
      'A freelance technology services brand I founded to build websites, web systems, and mobile apps for Tanzanian businesses.',
  },
  summary:
    'Results-driven Computer Science and Business Analytics student with hands-on experience building full-stack web systems across internships in India and freelance projects in Tanzania. Proficient in React, Node.js, TypeScript, Golang and PostgreSQL, with a track record of delivering production-ready applications, from university management systems to e-commerce platforms and data pipelines. Bilingual, with a deep understanding of the East African tech and business landscape.',
  // Optional: populate when ready to show a "Currently learning / exploring" row on /skills.
  currentlyLearning: [] as string[],
  navLinks: [
    {label: 'About', href: '/about'},
    {label: 'Experience', href: '/experience'},
    {label: 'Projects', href: '/projects'},
    {label: 'Skills', href: '/skills'},
    {label: 'Resume', href: '/resume'},
  ],
  factStrip: [
    {value: '3', label: 'Developer internships'},
    {value: '13', label: 'Projects shipped'},
    {value: 'India & Tanzania', label: 'Cross-market delivery'},
    {value: 'English & Swahili', label: 'Bilingual fluency'},
  ],
} as const;
