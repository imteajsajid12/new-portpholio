import type {
  BlogPost,
  Education,
  Experience,
  GithubStats,
  PortfolioData,
  Profile,
  Project,
  Repo,
  Skill,
  SkillGroup,
} from './types';

export const profile: Profile = {
  name: 'Alex Morgan',
  handle: 'alexmorgan',
  role: 'Full-Stack Software Engineer',
  tagline: 'Available for new opportunities',
  bio: 'A passionate Full-Stack Software Engineer with 5+ years of experience crafting scalable, elegant digital products. I turn complex problems into beautiful, performant solutions using modern web technologies.',
  email: 'alex@morgan.dev',
  phone: '+1 (415) 555-1234',
  location: 'San Francisco, CA',
  yearsExperience: 5,
  available: true,
  resumeUrl: '#',
  roles: [
    'Full-Stack Developer',
    'Software Engineer',
    'UI/UX Enthusiast',
    'Cloud Architect',
    'Open Source Contributor',
  ],
  social: [
    { label: 'GitHub', icon: 'fab fa-github', url: '#' },
    { label: 'LinkedIn', icon: 'fab fa-linkedin-in', url: '#' },
    { label: 'Twitter', icon: 'fab fa-twitter', url: '#' },
    { label: 'Dev.to', icon: 'fab fa-dev', url: '#' },
  ],
  stats: [
    { label: 'Projects', value: 50 },
    { label: 'Happy Clients', value: 30 },
    { label: 'Awards', value: 15 },
  ],
  highlights: [
    { label: 'Name', value: 'Alex Morgan', icon: 'fas fa-user' },
    { label: 'Email', value: 'alex@morgan.dev', icon: 'fas fa-envelope' },
    { label: 'Location', value: 'San Francisco, CA', icon: 'fas fa-map-marker-alt' },
    { label: 'Experience', value: '5+ Years', icon: 'fas fa-briefcase' },
  ],
};

export const skills: Skill[] = [
  { name: 'React', icon: 'devicon-react-original', color: 'text-cyan-400', level: 95, category: 'frontend' },
  { name: 'Next.js', icon: 'devicon-nextjs-original', color: 'text-white', level: 92, category: 'frontend' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain', color: 'text-blue-400', level: 95, category: 'frontend' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain', color: 'text-yellow-400', level: 98, category: 'frontend' },
  { name: 'Tailwind', icon: 'devicon-tailwindcss-original', color: 'text-cyan-400', level: 98, category: 'frontend' },
  { name: 'Vue.js', icon: 'devicon-vuejs-plain', color: 'text-green-400', level: 80, category: 'frontend' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain', color: 'text-green-500', level: 92, category: 'backend' },
  { name: 'Express', icon: 'devicon-express-original', color: 'text-white', level: 90, category: 'backend' },
  { name: 'Python', icon: 'devicon-python-plain', color: 'text-yellow-400', level: 90, category: 'backend' },
  { name: 'Go', icon: 'devicon-go-original-wordmark', color: 'text-cyan-400', level: 80, category: 'backend' },
  { name: 'Rust', icon: 'devicon-rust-original', color: 'text-orange-400', level: 65, category: 'backend' },
  { name: 'GraphQL', icon: 'devicon-graphql-plain', color: 'text-pink-400', level: 85, category: 'backend' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain', color: 'text-green-500', level: 88, category: 'database' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain', color: 'text-blue-400', level: 90, category: 'database' },
  { name: 'Redis', icon: 'devicon-redis-plain', color: 'text-red-500', level: 82, category: 'database' },
  { name: 'MySQL', icon: 'devicon-mysql-plain', color: 'text-blue-500', level: 85, category: 'database' },
  { name: 'Docker', icon: 'devicon-docker-plain', color: 'text-blue-400', level: 88, category: 'devops' },
  { name: 'Kubernetes', icon: 'devicon-kubernetes-plain', color: 'text-blue-500', level: 80, category: 'devops' },
  { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark', color: 'text-orange-400', level: 85, category: 'devops' },
  { name: 'Git', icon: 'devicon-git-plain', color: 'text-orange-500', level: 95, category: 'tools' },
  { name: 'Figma', icon: 'devicon-figma-plain', color: 'text-pink-400', level: 75, category: 'tools' },
  { name: 'Linux', icon: 'devicon-linux-plain', color: 'text-yellow-400', level: 85, category: 'tools' },
  { name: 'Jest', icon: 'devicon-jest-plain', color: 'text-red-400', level: 88, category: 'tools' },
  { name: 'Webpack', icon: 'devicon-webpack-plain', color: 'text-blue-400', level: 80, category: 'tools' },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Core Languages',
    icon: 'fas fa-code',
    accent: 'text-brand-400',
    items: [
      { name: 'JavaScript / TypeScript', level: 95 },
      { name: 'Python', level: 90 },
      { name: 'Go', level: 80 },
      { name: 'Rust', level: 65 },
    ],
  },
  {
    title: 'Frameworks',
    icon: 'fas fa-layer-group',
    accent: 'text-cyan-400',
    items: [
      { name: 'React / Next.js', level: 95 },
      { name: 'Node.js / Express', level: 92 },
      { name: 'Django / FastAPI', level: 85 },
      { name: 'Tailwind CSS', level: 98 },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'neural-analytics',
    title: 'Neural Analytics Platform',
    description: 'AI-powered analytics dashboard with real-time data visualization and predictive insights.',
    category: 'ai',
    tags: ['React', 'Python', 'TensorFlow', 'AWS'],
    gradient: 'from-brand-600 to-cyan-500',
    icon: 'fa-brain',
    featured: true,
    github: '#',
    demo: '#',
  },
  {
    id: 'ecoshop',
    title: 'EcoShop Marketplace',
    description: 'Full-featured e-commerce platform with real-time inventory and AI recommendations.',
    category: 'web',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis'],
    gradient: 'from-green-500 to-cyan-500',
    icon: 'fa-shopping-bag',
    featured: true,
    github: '#',
    demo: '#',
  },
  {
    id: 'chatflow',
    title: 'ChatFlow Messenger',
    description: 'Real-time messaging app with end-to-end encryption, voice calls, and file sharing.',
    category: 'web',
    tags: ['React', 'Socket.io', 'WebRTC', 'MongoDB'],
    gradient: 'from-pink-500 to-brand-600',
    icon: 'fa-comments',
    featured: false,
    github: '#',
    demo: '#',
  },
  {
    id: 'fittrack',
    title: 'FitTrack Pro',
    description: 'Cross-platform fitness tracking app with workout plans and progress analytics.',
    category: 'mobile',
    tags: ['React Native', 'Node.js', 'GraphQL'],
    gradient: 'from-orange-500 to-pink-500',
    icon: 'fa-dumbbell',
    featured: false,
    github: '#',
    demo: '#',
  },
  {
    id: 'devops-pipeline',
    title: 'DevOps Pipeline',
    description: 'Automated CI/CD platform with multi-cloud deployment and monitoring.',
    category: 'saas',
    tags: ['Go', 'Kubernetes', 'Terraform', 'Prometheus'],
    gradient: 'from-blue-500 to-brand-600',
    icon: 'fa-rocket',
    featured: true,
    github: '#',
    demo: '#',
  },
  {
    id: 'vision-ai',
    title: 'Vision AI Studio',
    description: 'Computer vision platform for image classification and object detection.',
    category: 'ai',
    tags: ['Python', 'PyTorch', 'FastAPI', 'Docker'],
    gradient: 'from-purple-500 to-pink-500',
    icon: 'fa-eye',
    featured: false,
    github: '#',
    demo: '#',
  },
];

export const experience: Experience[] = [
  {
    id: 'technova',
    period: '2023 — Present',
    role: 'Senior Software Engineer',
    company: 'TechNova Inc.',
    companyAccent: 'text-brand-400',
    icon: 'fas fa-laptop-code',
    gradient: 'from-brand-500 to-cyan-500',
    type: 'Full-time',
    mode: 'Remote',
    description:
      'Leading development of scalable microservices architecture serving 2M+ users. Mentoring junior developers and driving technical decisions across the platform.',
    tags: ['React', 'Node.js', 'AWS', 'Kubernetes'],
  },
  {
    id: 'pixelcraft',
    period: '2021 — 2023',
    role: 'Full-Stack Developer',
    company: 'PixelCraft Studios',
    companyAccent: 'text-cyan-400',
    icon: 'fas fa-code',
    gradient: 'from-cyan-500 to-brand-500',
    type: 'Full-time',
    mode: 'Hybrid',
    description:
      'Built and shipped 15+ production applications. Implemented CI/CD pipelines reducing deployment time by 60%. Collaborated with design teams on UX improvements.',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'startuphub',
    period: '2019 — 2021',
    role: 'Junior Developer',
    company: 'StartupHub',
    companyAccent: 'text-pink-400',
    icon: 'fas fa-seedling',
    gradient: 'from-brand-500 to-pink-500',
    type: 'Full-time',
    mode: 'On-site',
    description:
      'Started my professional journey building web applications. Learned agile methodologies and collaborated in cross-functional teams to deliver features on time.',
    tags: ['JavaScript', 'Vue.js', 'Laravel', 'MySQL'],
  },
  {
    id: 'codelabs',
    period: '2018 — 2019',
    role: 'Software Engineering Intern',
    company: 'CodeLabs Academy',
    companyAccent: 'text-yellow-400',
    icon: 'fas fa-graduation-cap',
    gradient: 'from-yellow-500 to-orange-500',
    type: 'Internship',
    mode: '',
    description:
      'Hands-on internship focusing on modern web development fundamentals. Contributed to internal tools and learned best practices in software engineering.',
    tags: ['HTML/CSS', 'Python', 'Git'],
  },
];

export const education: Education[] = [
  {
    id: 'stanford',
    period: '2015 — 2019',
    title: 'B.S. Computer Science',
    institution: 'Stanford University',
    icon: 'fas fa-university',
    accent: 'text-brand-400',
    gradient: 'from-brand-500 to-cyan-500',
    description:
      'Focused on algorithms, data structures, and software engineering principles. Graduated with honors and completed a senior thesis on distributed systems.',
    footerLabel: 'CGPA',
    footerValue: '3.92 / 4.0',
  },
  {
    id: 'aws',
    period: '2022',
    title: 'AWS Solutions Architect',
    institution: 'Amazon Web Services',
    icon: 'fas fa-certificate',
    accent: 'text-cyan-400',
    gradient: 'from-cyan-500 to-brand-500',
    description:
      'Professional certification validating expertise in designing distributed systems on AWS. Covered compute, storage, networking, and security best practices.',
    footerLabel: 'Status',
    footerValue: 'Certified',
    footerIcon: 'fas fa-check-circle',
  },
  {
    id: 'gcp',
    period: '2021',
    title: 'Professional Cloud Developer',
    institution: 'Google Cloud',
    icon: 'fab fa-google',
    accent: 'text-pink-400',
    gradient: 'from-pink-500 to-brand-500',
    description:
      'Certified in building scalable, highly available applications using Google-recommended practices and tools on Google Cloud Platform.',
    footerLabel: 'Status',
    footerValue: 'Certified',
    footerIcon: 'fas fa-check-circle',
  },
  {
    id: 'cka',
    period: '2023',
    title: 'Certified Kubernetes Admin',
    institution: 'CNCF / Linux Foundation',
    icon: 'fas fa-shield-alt',
    accent: 'text-yellow-400',
    gradient: 'from-yellow-500 to-orange-500',
    description:
      'Advanced certification in Kubernetes administration, covering cluster architecture, installation, configuration, and troubleshooting.',
    footerLabel: 'Status',
    footerValue: 'Certified',
    footerIcon: 'fas fa-check-circle',
  },
];

export const blog: BlogPost[] = [
  {
    id: 'langchain-agents',
    title: 'Building Intelligent Agents with LangChain and GPT-4',
    excerpt:
      'A comprehensive guide to creating autonomous AI agents that can reason, plan, and execute complex tasks...',
    category: 'AI / ML',
    categoryIcon: 'fas fa-folder',
    categoryAccent: 'text-brand-400',
    date: 'Dec 5, 2026',
    readTime: '8 min read',
    gradient: 'from-brand-600 to-cyan-500',
    icon: 'fas fa-brain',
    author: 'Alex Morgan',
    url: '#',
  },
  {
    id: 'kubernetes-scale',
    title: 'Kubernetes at Scale: Lessons from Running 1000+ Pods',
    excerpt:
      'Real-world insights and battle-tested strategies for managing large-scale Kubernetes clusters in production...',
    category: 'DevOps',
    categoryIcon: 'fas fa-folder',
    categoryAccent: 'text-pink-400',
    date: 'Nov 28, 2026',
    readTime: '12 min read',
    gradient: 'from-pink-500 to-brand-600',
    icon: 'fas fa-server',
    author: 'Alex Morgan',
    url: '#',
  },
  {
    id: 'react-server-components',
    title: 'React 19 Server Components: The Complete Guide',
    excerpt:
      'Deep dive into React Server Components, how they work under the hood, and how to leverage them for better performance...',
    category: 'Performance',
    categoryIcon: 'fas fa-folder',
    categoryAccent: 'text-cyan-400',
    date: 'Nov 15, 2026',
    readTime: '6 min read',
    gradient: 'from-cyan-500 to-green-500',
    icon: 'fas fa-bolt',
    author: 'Alex Morgan',
    url: '#',
  },
];

export const repos: Repo[] = [
  {
    name: 'react-ai-toolkit',
    description: 'A collection of React hooks and components for building AI-powered interfaces.',
    language: 'JavaScript',
    languageColor: 'bg-yellow-400',
    stars: '428',
    forks: '67',
    url: '#',
    visibility: 'Public',
  },
  {
    name: 'go-microservices',
    description: 'Production-ready microservices template in Go with gRPC, Kafka, and Kubernetes.',
    language: 'Go',
    languageColor: 'bg-cyan-400',
    stars: '312',
    forks: '45',
    url: '#',
    visibility: 'Public',
  },
  {
    name: 'tailwind-dashboard',
    description: 'Beautiful admin dashboard template built with Tailwind CSS and Alpine.js.',
    language: 'TypeScript',
    languageColor: 'bg-blue-400',
    stars: '589',
    forks: '124',
    url: '#',
    visibility: 'Public',
  },
];

function buildContributionGraph(weeks = 52): number[] {
  const cells: number[] = [];
  let seed = 1337;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let w = 0; w < weeks; w += 1) {
    for (let d = 0; d < 7; d += 1) {
      const r = rand();
      let level = 0;
      if (r > 0.7) level = 1;
      if (r > 0.85) level = 2;
      if (r > 0.95) level = 3;
      cells.push(level);
    }
  }
  return cells;
}

export const github: GithubStats = {
  handle: 'alexmorgan',
  role: 'Software Engineer',
  repos: '142',
  stars: '2.4k',
  followers: '890',
  contributions: '1,247',
  profileUrl: '#',
  contributionsLastYear: '1,247 contributions in the last year',
  graph: buildContributionGraph(),
};

export const portfolio: PortfolioData = {
  profile,
  skills,
  skillGroups,
  projects,
  experience,
  education,
  blog,
  repos,
  github,
};
