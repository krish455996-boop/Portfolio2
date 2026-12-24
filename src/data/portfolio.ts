import classmindImg from '../assets/classmind-ai.jpg'
import eldercareImg from '../assets/eldercare-connect-ai.jpg'
import noviImg from '../assets/novi-ai.jpg'
import spotizImg from '../assets/spotiz-ai.jpg'
import heroVisualImg from '../assets/hero-tech-visual.jpg'

export interface ProfileData {
  name: string
  shortLogo: string
  title: string
  heroGreeting: string
  heroDescription: string
  about: string
  careerObjective: string
  email: string
  location: string
  college: string
  degree: string
  academicYear: string
  heroVisual: string
  /** Set to a real URL (e.g. "https://github.com/username") once available */
  githubUrl: string | null
  /** Set to a real URL (e.g. "https://linkedin.com/in/username") once available */
  linkedinUrl: string | null
  /** Set to a real file path/URL (e.g. "/resume.pdf") once uploaded to public/ */
  resumeUrl: string | null
}

export interface SkillCategory {
  id: string
  category: string
  icon: 'code' | 'layout' | 'server' | 'database' | 'wrench'
  description: string
  skills: string[]
}

export interface ProjectItem {
  id: string
  title: string
  tagline: string
  description: string
  focusAreas: string[]
  tags: string[]
  image: string
  status: 'Concept'
  githubUrl: string | null
  demoUrl: string | null
}

export interface StrengthItem {
  id: string
  title: string
  description: string
  icon: 'puzzle' | 'sparkles' | 'zap' | 'users' | 'compass' | 'book'
}

export interface NavLinkItem {
  label: string
  href: string
  id: string
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const PROFILE: ProfileData = {
  name: 'Harikrishnan S.',
  shortLogo: 'HS',
  title: 'Full Stack Developer',
  heroGreeting: "Hi, I'm Harikrishnan\u00A0S.",
  heroDescription:
    "I'm a B.Tech Information Technology student passionate about software development, modern technologies and building digital solutions that solve real-world problems.",
  about:
    "I'm an enthusiastic Information Technology student at Nandha College of Technology. I am interested in frontend and backend development, application development and artificial intelligence. I enjoy learning new technologies, building practical projects and continuously improving my programming skills.",
  careerObjective:
    'To become a skilled Full Stack Developer by continuously improving my programming knowledge, building practical applications and contributing to innovative software solutions.',
  email: 'harikrishnan12407@gmail.com',
  location: 'Tamil Nadu, India',
  college: 'Nandha College of Technology',
  degree: 'B.Tech – Information Technology',
  academicYear: '2nd Year',
  heroVisual: heroVisualImg,
  githubUrl: null,
  linkedinUrl: null,
  resumeUrl: null,
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    category: 'Programming',
    icon: 'code',
    description: 'Core languages for problem solving and software foundations.',
    skills: ['Java', 'Python', 'C', 'C++'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    icon: 'layout',
    description: 'Building clean, responsive, and interactive user interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'backend',
    category: 'Backend',
    icon: 'server',
    description: 'Server-side logic and API-driven application architecture.',
    skills: ['Node.js', 'REST APIs'],
  },
  {
    id: 'database',
    category: 'Database',
    icon: 'database',
    description: 'Cloud-ready data storage and backend-as-a-service platforms.',
    skills: ['Firebase', 'Supabase'],
  },
  {
    id: 'tools',
    category: 'Tools',
    icon: 'wrench',
    description: 'Everyday development, version control, and mobile tooling.',
    skills: ['Git', 'GitHub', 'VS Code', 'Android Studio'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'classmind-ai',
    title: 'ClassMind AI',
    tagline: 'AI-powered educational assistant concept',
    description:
      'A concept for an intelligent academic companion designed to help students organize study topics, break down complex concepts, and support structured learning workflows.',
    focusAreas: [
      'Student-friendly concept explanations',
      'Organized topic & study workflow design',
      'Accessible modern web interface',
    ],
    tags: ['AI Concept', 'EdTech', 'React', 'REST APIs'],
    image: classmindImg,
    status: 'Concept',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'eldercare-connect-ai',
    title: 'ElderCare Connect AI',
    tagline: 'Elderly assistance & emergency support platform concept',
    description:
      'A concept focused on supporting elderly individuals and caregivers through simple daily assistance workflows, clear communication channels, and timely emergency-support design.',
    focusAreas: [
      'High-clarity, accessible user experience',
      'Emergency alert workflow planning',
      'Caregiver connection architecture',
    ],
    tags: ['AI Concept', 'Accessibility', 'Full Stack', 'Firebase'],
    image: eldercareImg,
    status: 'Concept',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'novi-ai',
    title: 'Novi AI',
    tagline: 'AI conversational assistant concept',
    description:
      'An exploratory concept for a clean, responsive conversational AI interface focused on fluid dialogue presentation, contextual clarity, and distraction-free user interaction.',
    focusAreas: [
      'Fluid conversational UI patterns',
      'Responsive cross-device messaging layout',
      'Modular frontend architecture',
    ],
    tags: ['AI Concept', 'Conversational UI', 'React', 'Node.js'],
    image: noviImg,
    status: 'Concept',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'spotiz-ai',
    title: 'Spotiz AI',
    tagline: 'AI-powered music platform concept',
    description:
      'A music platform concept exploring intelligent discovery experiences, atmospheric visual design, and smooth media-focused interfaces tailored to listener moods and preferences.',
    focusAreas: [
      'Atmospheric media interface exploration',
      'Mood-driven discovery concept design',
      'Clean playlist & audio card layouts',
    ],
    tags: ['AI Concept', 'Music Tech', 'JavaScript', 'Supabase'],
    image: spotizImg,
    status: 'Concept',
    githubUrl: null,
    demoUrl: null,
  },
]

export const STRENGTHS: StrengthItem[] = [
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description: 'Breaking challenges down into clear, logical, and manageable steps.',
    icon: 'puzzle',
  },
  {
    id: 'creative-thinking',
    title: 'Creative Thinking',
    description: 'Exploring thoughtful ideas and modern approaches to digital experiences.',
    icon: 'sparkles',
  },
  {
    id: 'quick-learning',
    title: 'Quick Learning',
    description: 'Picking up new frameworks, tools, and engineering concepts efficiently.',
    icon: 'zap',
  },
  {
    id: 'team-collaboration',
    title: 'Team Collaboration',
    description: 'Communicating clearly and contributing positively in group environments.',
    icon: 'users',
  },
  {
    id: 'adaptability',
    title: 'Adaptability',
    description: 'Staying flexible when requirements, tools, or project scopes evolve.',
    icon: 'compass',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    description: 'Consistently improving programming fundamentals and practical skills.',
    icon: 'book',
  },
]

export const CONTACT_CONFIG = {
  /**
   * No backend email service is wired yet.
   * To enable direct submissions later, integrate a provider (e.g., Formspree,
   * EmailJS, Resend, or a custom API endpoint) and set this to a real URL.
   */
  formEndpoint: null as string | null,
}
