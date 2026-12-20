export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
  usageSummary: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    skills: ['TypeScript', 'JavaScript', 'Go (Golang)', 'Python', 'C++'],
    usageSummary:
      'TypeScript powers full-stack web apps, Go serves fast booking and calculation backends, and Python drives data pipelines and browser automation.',
  },
  {
    id: 'frontend',
    name: 'Frontend',
    skills: ['React', 'Tailwind CSS', 'HTML/CSS', 'Bootstrap'],
    usageSummary:
      'Used to ship responsive, accessible interfaces from multi-role marketplaces to internal scheduling tools and client websites.',
  },
  {
    id: 'backend-apis',
    name: 'Backend & APIs',
    skills: ['Node.js', 'REST APIs', 'Postman'],
    usageSummary:
      'Structuring REST endpoints, authentication boundaries, validation, and integration testing across Node.js and Go services.',
  },
  {
    id: 'databases',
    name: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'Supabase'],
    usageSummary:
      'Relational schema modeling, indexing, and managed auth/data workflows with Supabase.',
  },
  {
    id: 'system-design',
    name: 'System Design Thinking',
    skills: ['System Design', 'API Design', 'Data Modeling', 'Scalability'],
    usageSummary:
      'Breaking products down into reliable architectures—schema design, service boundaries, and trade-offs—across marketplaces, booking platforms, and accounting systems.',
  },
  {
    id: 'testing-qa',
    name: 'Testing & QA',
    skills: ['Selenium (Python)', 'Automated web testing'],
    usageSummary:
      'Writing automated end-to-end test suites to verify key flows and catch regressions before production releases.',
  },
  {
    id: 'tools-workflow',
    name: 'Tools & workflow',
    skills: ['Git', 'GitHub', 'GitLab', 'VS Code', 'GitHub Copilot', 'ClickUp', 'Notion'],
    usageSummary:
      'Version control, code reviews, sprint tracking, and living technical documentation across solo and cross-functional teams.',
  },
  {
    id: 'soft-skills',
    name: 'Soft skills',
    skills: ['Collaboration', 'Problem-solving', 'Communication', 'Time management'],
    usageSummary:
      'Applied across university product teams, direct client discovery in Tanzania, and high-volume logistics coordination.',
  },
];
