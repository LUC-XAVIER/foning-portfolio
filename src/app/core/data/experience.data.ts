import { ExperienceItem } from '../models/portfolio.models';

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'openxtech',
    company: 'Openxtech SARL',
    sector: 'Fintech',
    role: 'AI & Backend Engineering Intern',
    period: 'MAY – SEP 2026',
    shortHook: 'Architected biometric KYC SaaS, FinReg regulatory RAG, and BluCash integrations.',
    highlights: [
      'Built MFI KYC API: biometric KYC SaaS enabling microfinance institutions to verify NIC & passport identities via ML document processing.',
      'Built FinReg: RAG-powered assistant giving financial institutions instant access to COBAC, CEMAC, and BEAC regulatory knowledge.',
      'Contributed to BluCash platform testing, documentation, communication, integration layer, and rebranding content.',
      'Mentored fellow interns in HTML, CSS, and JavaScript fundamentals.',
    ],
    stack: ['Python', 'FastAPI', 'ArcFace', 'FAISS', 'Angular', 'PostgreSQL'],
  },
  {
    id: 'cenadi',
    company: 'CENADI',
    sector: 'Public Tech & Systems',
    role: 'Frontend & Mobile Engineering Intern',
    period: 'JUL – AUG 2025',
    shortHook: 'Shipped real-time WebSocket mobile messaging and Figma-to-Flutter production UI.',
    highlights: [
      'Built a real-time messaging app using Flutter, Express, Node.js, and WebSockets.',
      'Collaborated in a frontend team to convert a Figma-designed project into production Flutter source code.',
    ],
    stack: ['Flutter', 'Node.js', 'Express', 'WebSockets'],
  },
  {
    id: 'egis',
    company: 'EGIS Cameroun',
    sector: 'Engineering Consultancy',
    role: 'Blue-Collar Intern',
    period: 'JUL – AUG 2021',
    shortHook: 'Early exposure to large-scale engineering project management and multidisciplinary fieldwork.',
    highlights: [
      'Gained early exposure to civil engineering project management and multidisciplinary team collaboration.',
    ],
    stack: ['Project Management', 'Systems Coordination'],
  },
];
