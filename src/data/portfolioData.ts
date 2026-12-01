import {
  Briefcase,
  Code2,
  Terminal,
  Layers,
  Smartphone,
  Server,
  Cpu,
  Cloud,
  Coffee,
  MessageSquare,
  Github,
  Linkedin,
  Instagram,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from 'lucide-react';
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaAws,
  FaFigma,
} from 'react-icons/fa';
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiExpress,
  SiDotnet,
  SiMysql,
  SiMongodb,
  SiPostman,
  SiRedux,
  SiVercel,
  SiMui,
} from 'react-icons/si';
import type { IconType } from 'react-icons';

export type RoomId =
  | 'home'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'about'
  | 'education'
  | 'services'
  | 'contact';

export interface RoomDefinition {
  id: RoomId;
  doorNumber: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  stopProgress: number;
  /** 3D position of the doorway frame [x, y, z]. Entrance is at [0,0,1.5]. */
  doorPosition: [number, number, number];
}

export const GALLERY_ROOMS: RoomDefinition[] = [
  {
    id: 'home',
    doorNumber: '00',
    label: 'Home',
    shortLabel: 'Home',
    subtitle: 'Architectural Residence',
    stopProgress: 0,
    doorPosition: [0, 0, 1.5],
  },
  {
    id: 'about',
    doorNumber: '01',
    label: 'About Me',
    shortLabel: 'About',
    subtitle: 'Profile & Mindset',
    stopProgress: 0.142,
    doorPosition: [14, 0, -14],
  },
  {
    id: 'education',
    doorNumber: '02',
    label: 'Education & Milestones',
    shortLabel: 'Education',
    subtitle: 'Academic Journey',
    stopProgress: 0.285,
    doorPosition: [28, 0, -28],
  },
  {
    id: 'skills',
    doorNumber: '03',
    label: 'Tech Stack',
    shortLabel: 'Stack',
    subtitle: 'Technologies & Tools',
    stopProgress: 0.428,
    doorPosition: [42, 0, -42],
  },
  {
    id: 'experience',
    doorNumber: '04',
    label: 'Experience',
    shortLabel: 'Experience',
    subtitle: 'Career Progression',
    stopProgress: 0.571,
    doorPosition: [56, 0, -56],
  },
  {
    id: 'projects',
    doorNumber: '05',
    label: 'Projects',
    shortLabel: 'Projects',
    subtitle: 'Selected Works',
    stopProgress: 0.714,
    doorPosition: [70, 0, -70],
  },
  {
    id: 'services',
    doorNumber: '06',
    label: 'Services',
    shortLabel: 'Services',
    subtitle: 'Engineering Offerings',
    stopProgress: 0.857,
    doorPosition: [84, 0, -84],
  },
  {
    id: 'contact',
    doorNumber: '07',
    label: 'Contact',
    shortLabel: 'Contact',
    subtitle: 'Direct Connect Hub',
    stopProgress: 1.0,
    doorPosition: [98, 0, -98],
  },
];

export const profileData = {
  firstName: 'Sachin',
  fullName: 'Sachin Kumar Vishwakarma',
  title: 'Full Stack Software Developer',
  roles: [
    'Full Stack Developer',
    'React Native Builder',
    'Backend Architect',
  ],
  intro:
    'Specializing in high-performance web and mobile applications with React, Node.js, Express, MySQL, and .NET Core. Focused on clean architecture, intuitive interfaces, and scalable engineering.',
  location: 'Jharkhand, India',
  timezoneLabel: 'Jharkhand, India (IST)',
  availability: 'Open to full-time roles and select projects',
  responseSla: 'Avg. response < 2h',
  resumeUrl: '/SachinVishw.pdf',
  email: 'sachinvishw193@gmail.com',
  phone: '+91 7209823085',
  whatsappUrl: `https://wa.me/917209823085?text=${encodeURIComponent(
    'Hi Sachin, I found your portfolio and would like to connect with you.'
  )}`,
  socials: [
    {
      label: 'GitHub',
      icon: Github,
      href: 'https://github.com/SachiinVishwakarma',
      handle: 'SachiinVishwakarma',
    },
    {
      label: 'LinkedIn',
      icon: Linkedin,
      href: 'https://linkedin.com/in/SachiinVishwakarma',
      handle: 'in/SachiinVishwakarma',
    },
    {
      label: 'Instagram',
      icon: Instagram,
      href: 'https://instagram.com/imsachiiin',
      handle: '@imsachiiin',
    },
    {
      label: 'Email',
      icon: Mail,
      href: 'mailto:sachinvishw193@gmail.com',
      handle: 'sachinvishw193@gmail.com',
    },
  ],
  contactItems: [
    { label: 'Email', value: 'sachinvishw193@gmail.com', icon: Mail },
    { label: 'Location', value: 'Jharkhand, India', icon: MapPin },
    { label: 'Phone', value: '+91 7209823085', icon: Phone },
  ],
};

export interface ExperienceItem {
  number: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  status: string;
  isCurrent: boolean;
  description: string;
  highlights: string[];
  techStack: string[];
  icon: LucideIcon;
}

export const experiencesData: ExperienceItem[] = [
  {
    number: '01',
    period: 'June 2025 – Present',
    role: 'React Developer Intern',
    company: 'Eimple Labs',
    location: 'Remote',
    type: 'Internship',
    status: 'Active role',
    isCurrent: true,
    description:
      'Architecting responsive, high-performance web applications using ReactJS, Material UI, Redux Toolkit, and scalable component systems while collaborating in agile sprint workflows.',
    highlights: [
      'Engineered modular, reusable React UI components following atomic design principles',
      'Implemented Redux Toolkit state slices for asynchronous global data synchronization, reducing redundant re-renders by 35%',
      'Integrated complex REST API endpoints with typed payload validation and error boundaries',
      'Audited and optimized Core Web Vitals, UI render cycles, and cross-browser responsiveness',
    ],
    techStack: ['React', 'Redux Toolkit', 'Material UI', 'JavaScript', 'REST APIs', 'Git'],
    icon: Code2,
  },
  {
    number: '02',
    period: 'June 2024 – May 2025',
    role: 'Node.js Developer Intern',
    company: 'Eimple Labs',
    location: 'Remote',
    type: 'Internship',
    status: 'Completed',
    isCurrent: false,
    description:
      'Developed secure backend services, micro-endpoints, and relational database architectures using Node.js, Express.js, and MySQL for enterprise client applications.',
    highlights: [
      'Built scalable RESTful micro-endpoints with Express.js and structured MVC patterns',
      'Implemented tokenized JWT authentication and role-based access control (RBAC) middleware',
      'Designed and indexed relational MySQL schemas, optimizing complex query execution speeds',
      'Integrated server APIs with client applications and automated request payload sanitization',
    ],
    techStack: ['Node.js', 'Express.js', 'MySQL', 'JWT Auth', 'REST APIs', 'Postman'],
    icon: Terminal,
  },
];

export interface ProjectItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  features: string[];
  github?: string;
  demo?: string;
  download?: string;
  featured: boolean;
}

export const projectsData: ProjectItem[] = [
  {
    number: '001',
    title: 'Funfinity Gaming Hub',
    subtitle: 'Interactive Web Entertainment Platform',
    description:
      'A high-performance modern gaming platform featuring instant browser games, dynamic category browsing, responsive touch controls, and smooth gameplay.',
    longDescription:
      'Funfinity is an interactive gaming portal engineered with React and Vite for fast load times. It provides curated browser-based games, responsive controls, category filters, and an optimized canvas rendering layer.',
    image: '/funfinity.png',
    tags: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'HTML5 Canvas'],
    features: [
      'Multi-game interactive catalog with instant load',
      'Smooth keyboard and touch responsive controls',
      'Custom theme toggle and local score tracking',
      'Mobile-optimized lightweight architecture',
    ],
    github: 'https://github.com/SachiinVishwakarma/GameHub.git',
    demo: 'https://fun-finity.vercel.app',
    featured: true,
  },
  {
    number: '002',
    title: 'Academic Campus ERP',
    subtitle: 'Full-Stack Institutional Management System',
    description:
      'An enterprise academic management ecosystem with role-based JWT authentication, student records, fee automation, and administrative dashboards.',
    longDescription:
      'Designed to streamline university operations, Academic ERP handles complex workflows including admissions, attendance tracking, grade calculations, faculty records, and secure student portals.',
    image:
      'https://cdn.libsys.co.in/fetch/15/1/CONTENT/BACKGROUND/Academic%20Campus%20ERP_1683790130843.jpg',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'],
    features: [
      'Role-based access control (Admin, Faculty, Student)',
      'Secure token-based JWT authentication',
      'Real-time grade and attendance tracking',
      'Comprehensive database query optimization',
    ],
    github: 'https://github.com/SachiinVishwakarma',
    demo: '#',
    featured: true,
  },
  {
    number: '003',
    title: 'KriyaHub Task OS',
    subtitle: 'Cross-Platform Mobile Task Manager',
    description:
      'A native mobile productivity application crafted for daily workflow management, local persistence, and intuitive gesture interactions.',
    longDescription:
      'KriyaHub is an Android productivity application built with React Native. It offers offline persistence, categorized task boards, a priority matrix, and responsive mobile interactions.',
    image: '/kriyahub.png',
    tags: ['React Native', 'JavaScript', 'AsyncStorage', 'Android SDK'],
    features: [
      'Offline-first architecture with local cache',
      'Categorized task lists with priority indicators',
      'Smooth gestures and haptic-ready interactions',
      'Exportable standalone APK build',
    ],
    download: '/kriyahub.apk',
    featured: false,
  },
  {
    number: '004',
    title: 'Commonsense AI Research',
    subtitle: 'Natural Language Reasoning Exploration',
    description:
      'An exploratory AI research project investigating commonsense reasoning benchmarks using transformer architectures, NLP pipelines, and machine learning.',
    longDescription:
      'This research initiative investigates semantic understanding and commonsense inference in deep neural models, evaluating NLP models against structured benchmark datasets.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMheEmdQGdDgE3tIsZHc1dHCq-ayxrKEmzXQ&s',
    tags: ['Python', 'Machine Learning', 'NLP', 'TensorFlow', 'Data Science'],
    features: [
      'Custom NLP tokenization and dataset preprocessing',
      'Evaluation against commonsense QA benchmarks',
      'Model performance analysis and metrics',
      'Research documentation and comparative findings',
    ],
    github: 'https://github.com/SachiinVishwakarma',
    demo: '#',
    featured: false,
  },
];

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools';
  color: string;
  icon: IconType;
  level: 'Advanced' | 'Intermediate' | 'Foundational';
}

export const skillsData: SkillItem[] = [
  // Frontend
  { name: 'React', category: 'Frontend', color: '#06B6D4', icon: FaReact, level: 'Advanced' },
  { name: 'Next.js', category: 'Frontend', color: '#18181B', icon: SiNextdotjs, level: 'Intermediate' },
  { name: 'TypeScript', category: 'Frontend', color: '#3178C6', icon: SiTypescript, level: 'Advanced' },
  { name: 'JavaScript', category: 'Frontend', color: '#EAB308', icon: SiJavascript, level: 'Advanced' },
  { name: 'Tailwind CSS', category: 'Frontend', color: '#06B6D4', icon: SiTailwindcss, level: 'Advanced' },
  { name: 'Framer Motion', category: 'Frontend', color: '#EC4899', icon: SiFramer, level: 'Advanced' },
  { name: 'Redux Toolkit', category: 'Frontend', color: '#7C3AED', icon: SiRedux, level: 'Intermediate' },
  { name: 'Material UI', category: 'Frontend', color: '#007FFF', icon: SiMui, level: 'Advanced' },

  // Backend
  { name: 'Node.js', category: 'Backend', color: '#16A34A', icon: FaNodeJs, level: 'Advanced' },
  { name: 'Express.js', category: 'Backend', color: '#18181B', icon: SiExpress, level: 'Advanced' },
  { name: '.NET Core', category: 'Backend', color: '#6D28D9', icon: SiDotnet, level: 'Intermediate' },
  { name: 'MySQL', category: 'Backend', color: '#0284C7', icon: SiMysql, level: 'Advanced' },
  { name: 'MongoDB', category: 'Backend', color: '#15803D', icon: SiMongodb, level: 'Intermediate' },
  { name: 'REST APIs', category: 'Backend', color: '#EA580C', icon: SiPostman, level: 'Advanced' },

  // Tools
  { name: 'Git', category: 'Tools', color: '#DC2626', icon: FaGitAlt, level: 'Advanced' },
  { name: 'GitHub', category: 'Tools', color: '#181717', icon: FaGithub, level: 'Advanced' },
  { name: 'Docker', category: 'Tools', color: '#0284C7', icon: FaDocker, level: 'Foundational' },
  { name: 'AWS', category: 'Tools', color: '#D97706', icon: FaAws, level: 'Foundational' },
  { name: 'Figma', category: 'Tools', color: '#EA580C', icon: FaFigma, level: 'Intermediate' },
  { name: 'Vercel', category: 'Tools', color: '#111111', icon: SiVercel, level: 'Advanced' },
];

export const aboutData = {
  headline: 'Turning complex problems into clean, scalable software',
  paragraphs: [
    "I'm Sachin Kumar Vishwakarma, a Computer Science Engineering student and full stack software developer with hands-on experience across modern frontend and backend ecosystems.",
    'From designing fluid user experiences with React, Next.js, and Framer Motion to building reliable REST APIs with Node.js, Express, MySQL, and .NET, I bridge the gap between design precision and engineering rigor.',
  ],
  passions: ['Clean Code', 'Fast UI', 'AI & Web3'],
  engineeringFocus: {
    title: 'Engineering & Architecture',
    detail:
      'Constantly studying distributed systems, clean code principles, and reactive UI architecture to write sustainable codebases.',
    currentFocus: 'Full Stack Scalability',
  },
  beyondCode: {
    title: 'Beyond the Code',
    detail:
      "When I'm not writing code, you'll find me exploring technical articles, playing chess, optimizing UI workflows, and learning new stacks.",
    tags: ['Strategy', 'Coffee', 'Lo-Fi'],
  },
  stats: [
    { value: '10+', label: 'Projects Built', desc: 'From games to enterprise ERP' },
    { value: '2', label: 'Internships', desc: 'React & Node.js at Eimple Labs' },
    { value: 'MERN', label: '+ .NET Core', desc: 'Full stack engineering' },
    { value: '100%', label: 'Commitment', desc: 'Continuous learner & builder' },
  ],
};

export const educationData = {
  degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
  institution: 'YBN University',
  location: 'Ranchi, Jharkhand, India',
  period: '2023 – Present',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Operating Systems',
    'Distributed Systems',
    'Computer Networks',
    'Full-Stack Software Engineering',
  ],
  milestones: [
    {
      year: '2023',
      stage: 'Stage 01',
      title: 'Started B.Tech Journey',
      desc: 'Began Computer Science Engineering at YBN University and immersed in core algorithms and modern web development.',
    },
    {
      year: '2024',
      stage: 'Stage 02',
      title: 'Node.js Developer Intern',
      desc: 'Developed RESTful backend APIs, JWT authentication protocols, and MySQL database optimizations at Eimple Labs.',
    },
    {
      year: '2025',
      stage: 'Stage 03',
      title: 'React Developer Intern',
      desc: 'Architected responsive frontend applications using ReactJS, Redux Toolkit state management, and modular component systems.',
    },
  ],
};

export interface ServiceItem {
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  icon: LucideIcon;
}

export const servicesData: ServiceItem[] = [
  {
    number: '001',
    tag: 'Full Stack Web Apps',
    title: 'Full Stack Web Development',
    subtitle: 'Modern, scalable web solutions',
    description:
      'End-to-end web engineering from responsive React and Next.js user interfaces to secure, robust Node.js and .NET backend APIs with streamlined deployment.',
    deliverables: [
      'Custom React / Next.js web applications',
      'Scalable REST API integrations',
      'Database architecture & state management',
      'Production Vercel / Cloud CI/CD deployment',
    ],
    techStack: ['React', 'Next.js', 'Node.js', 'Tailwind CSS', 'TypeScript'],
    icon: Code2,
  },
  {
    number: '002',
    tag: 'Mobile App Development',
    title: 'Cross-Platform Mobile Apps',
    subtitle: 'Native performance on iOS & Android',
    description:
      'Mobile experiences crafted with React Native, engineered for offline persistence, responsive gestures, and standalone production releases.',
    deliverables: [
      'React Native for iOS & Android',
      'Offline-first caching & local sync',
      'Smooth 60fps gestures & micro-interactions',
      'Standalone APK generation & store setup',
    ],
    techStack: ['React Native', 'Android SDK', 'AsyncStorage', 'Redux'],
    icon: Smartphone,
  },
  {
    number: '003',
    tag: 'Backend & Database Systems',
    title: 'Backend & Database Architecture',
    subtitle: 'High-throughput APIs & relational schemas',
    description:
      'Server architectures engineered with Node.js, Express.js, and .NET Core, featuring tokenized JWT authentication, indexed MySQL schemas, and structured middleware.',
    deliverables: [
      'Microservices & RESTful API endpoints',
      'MySQL, PostgreSQL & MongoDB schemas',
      'JWT Authentication & RBAC access control',
      'Server performance tuning & query optimization',
    ],
    techStack: ['Node.js', 'Express.js', '.NET Core', 'MySQL', 'MongoDB'],
    icon: Server,
  },
  {
    number: '004',
    tag: 'Interactive UI & 3D',
    title: 'Interactive UI & 3D Experiences',
    subtitle: 'WebGL & architectural motion design',
    description:
      'Bespoke digital interfaces built with Three.js / React Three Fiber 3D scenes, GSAP ScrollTrigger choreography, and physics-based Framer Motion transitions.',
    deliverables: [
      'Interactive Three.js 3D web scenes',
      'Scroll-choreographed motion systems',
      'Custom micro-interactions & design systems',
      'Core Web Vitals & 60fps rendering optimization',
    ],
    techStack: ['Three.js', 'React Three Fiber', 'GSAP', 'Framer Motion', 'Tailwind'],
    icon: Cpu,
  },
  {
    number: '005',
    tag: 'Cloud & DevOps',
    title: 'Cloud Deployment & DevOps',
    subtitle: 'Continuous integration & infrastructure',
    description:
      'Integration of third-party SDKs, AI endpoints, Docker containerization, automated build pipelines, and reliable cloud deployments.',
    deliverables: [
      'Third-party SDK & API integrations',
      'Docker container setups & environment parity',
      'Automated testing & CI/CD pipelines',
      'Vercel, AWS & cloud monitoring setup',
    ],
    techStack: ['Docker', 'AWS', 'Vercel', 'Git', 'Postman'],
    icon: Cloud,
  },
];

export const contactIntents = [
  {
    id: 'hire',
    title: 'Full-Time / Contract Role',
    desc: 'Engineering positions, hybrid or remote',
    icon: Briefcase,
    subject: 'Job Opportunity - Full Stack / Frontend Developer',
    body: 'Hi Sachin,\n\nWe came across your portfolio and would love to discuss a potential engineering opportunity with our team.\n\nCompany: \nRole / Tech Stack: \nTimeline / Location: \n\nBest regards,',
  },
  {
    id: 'project',
    title: 'Build Web / Mobile App',
    desc: 'Turn design & ideas into high-performance software',
    icon: Layers,
    subject: 'Project Inquiry - Web / Mobile Application',
    body: 'Hi Sachin,\n\nI have a project in mind and would love to discuss scope, timeline, and collaboration.\n\nProject Overview: \nKey Deliverables: \nEstimated Budget / Timeline: \n\nLooking forward to hearing from you,',
  },
  {
    id: 'backend',
    title: 'Backend & System Architecture',
    desc: 'APIs, database design, cloud scalability',
    icon: Terminal,
    subject: 'Architecture & API Consulting Inquiry',
    body: 'Hi Sachin,\n\nWe are looking for technical consulting on backend architecture, API design, or system scalability.\n\nChallenges / Scope: \n\nThanks,',
  },
  {
    id: 'coffee',
    title: 'Quick Chat & Tech Exchange',
    desc: 'Say hi, share ideas, or explore creative synergies',
    icon: Coffee,
    subject: 'Saying Hello / Tech Collaboration',
    body: 'Hi Sachin,\n\nSaw your portfolio and wanted to connect and say hello!\n\nMessage: ',
  },
];

export { MessageSquare };
