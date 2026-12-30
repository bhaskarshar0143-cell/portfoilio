export type PageId = 'home' | 'about' | 'skills' | 'clubs' | 'contact';

export const PORTFOLIO = {
  fullName: 'Bhaskar Sharma',
  shortName: 'Bhaskar',
  role: 'Web Developer & Front-End Developer (Beginner)',
  program: 'B.Tech CSE (AI & ML)',
  year: '1st Year',
  university: 'SRM University',
  email: 'bhaskar.shar0143@gmail.com',
  instagramHandle: '@bhaskarsharma',
  linkedinLabel: 'Bhaskar Sharma',
  githubHandle: '@bhaskarsharma',
  portraitColor: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_10.50.46_PM_cd220e13.jpeg',
  aboutPhoto: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_10.50.46_PM_cd220e13.jpeg',
  deskPhoto: '/src/assets/images/bhaskar_desk_sketchbook_1798660737631.jpg',
} as const;

export const STATS = [
  { value: '1st', label: 'Year at SRM' },
  { value: 'AI & ML', label: 'Branch' },
  { value: '2', label: 'College clubs' },
  { value: 'Hackathon', label: 'Participant' },
] as const;

export const INTERESTS = ['Reading', 'Playing games', 'Poetry', 'Coding'] as const;

export interface SkillItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
  accent: 'sky' | 'butter' | 'blush';
}

export const SKILLS: SkillItem[] = [
  {
    id: 'frontend',
    title: 'Front-end development',
    category: 'Develop',
    summary: 'Learning to build responsive, interactive web interfaces.',
    details: [
      'Semantic HTML, modern CSS layouts, and Tailwind styling',
      'Interactive components with React and TypeScript',
      'Responsive design across laptop, tablet, and phone screens',
    ],
    accent: 'sky',
  },
  {
    id: 'design',
    title: 'Visual design',
    category: 'Design',
    summary: 'Exploring layouts, aesthetics and user-friendly interfaces.',
    details: [
      'Sketching wireframes on paper before jumping into code',
      'Readable typography pairing and balanced spacing',
      'Clean visual hierarchy with thoughtful color accents',
    ],
    accent: 'butter',
  },
  {
    id: 'aiml',
    title: 'AI & ML',
    category: 'Study',
    summary: 'Building a foundation in artificial intelligence and machine learning.',
    details: [
      'Core Python programming and problem-solving fundamentals',
      'Linear algebra, probability, and mathematical intuition',
      'Exploring how intelligent systems pair with everyday web apps',
    ],
    accent: 'blush',
  },
];

export interface JourneyItem {
  id: string;
  title: string;
  role: string;
  summary: string;
  highlight: string;
  accent: 'sky' | 'butter' | 'blush';
}

export const JOURNEY: JourneyItem[] = [
  {
    id: 'techspace',
    title: 'TechSpace',
    role: 'Management team',
    summary: 'Member of the management team at the TechSpace college club.',
    highlight: 'Event coordination · Community operations · Team collaboration',
    accent: 'sky',
  },
  {
    id: 'navrasa',
    title: 'Navrasa',
    role: 'Anchor',
    summary: 'Anchor at the Navrasa club, hosting cultural stages and live sessions.',
    highlight: 'Public speaking · Stage presence · Audience engagement',
    accent: 'butter',
  },
  {
    id: 'hackathon',
    title: 'Hackathon',
    role: 'Participation',
    summary: 'Participated in a hackathon and explored collaborative problem-solving.',
    highlight: 'Rapid prototyping · Team brainstorming · Under-the-clock shipping',
    accent: 'blush',
  },
];
