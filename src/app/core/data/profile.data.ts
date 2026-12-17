import { AwardItem, ContactChannel, TelemetryMetric } from '../models/portfolio.models';

export const HERO_PROFILE = {
  brandInitials: 'LX',
  shortName: 'Luc-Xavier Foning',
  fullName: 'FONING LACKMATA Luc-Xavier',
  location: 'Yaoundé, Cameroon',
  coordinates: '3.8480° N, 11.5021° E',
  academicStatus: '5th Year CS & IS · Institut Saint Jean',
  version: 'V.2026',
  taglineLead: 'Computer Science & Information Systems student and developer focused on',
  highlights: ['AI/ML systems', 'biometric pipelines', 'full-stack engineering'],
  shortBio:
    'Building end-to-end intelligent systems—from production biometric KYC pipelines and regulatory RAG assistants to offline-first mobile platforms.',
  fullBioParagraphs: [
    '5th-year Computer Science & Information Systems student at Institut Saint Jean / Saint Jean Ingénieur in Yaoundé, Cameroon. I build end-to-end intelligent systems—from production biometric KYC pipelines and regulatory RAG assistants to offline-first mobile platforms and real-time messaging apps.',
    'My focus is uniting clean backend engineering, vector search, and computer vision models to solve real-world operational challenges across fintech, healthcare, and agriculture.',
  ],
  softSkills: [
    {
      name: 'Teamwork & Collaboration',
      detail: 'Cross-functional sprint execution across AI, backend, and Flutter/Angular frontend teams.',
    },
    {
      name: 'Critical Thinking',
      detail: 'Breaking down complex fintech compliance and biometric spoofing problems into testable architectures.',
    },
    {
      name: 'Adaptability',
      detail: 'Shipping smoothly across Python, TypeScript, Java, Flutter, and R depending on system needs.',
    },
  ],
  interests: [
    { name: 'Tennis', icon: 'sports_tennis', note: 'Precision, footwork & strategy' },
    { name: 'Basketball', icon: 'sports_basketball', note: 'Team rhythm & fast transitions' },
    { name: 'Soccer', icon: 'sports_soccer', note: 'Weekend matches & spatial awareness' },
    { name: 'Singing', icon: 'mic', note: 'Vocal harmony & creative expression' },
    { name: 'Dancing', icon: 'music_note', note: 'Energy, timing & choreography' },
    { name: 'Analytical Problem Solving', icon: 'psychology', note: 'Math Olympiads & algorithmic puzzles' },
  ],
};

export const DASHBOARD_TELEMETRY: TelemetryMetric[] = [
  {
    label: 'CORE FOCUS',
    value: 'Biometric KYC · RAG · Full-Stack',
    detail: 'Production ArcFace/FAISS identity pipelines, regulatory LLM retrieval, and modular Angular/FastAPI apps.',
    icon: 'fingerprint',
    route: '/experience',
  },
  {
    label: 'EDUCATION',
    value: 'Institut Saint Jean',
    detail: "Master's in Software Engineering — 5th Year Computer Science & Information Systems (2024–2027).",
    icon: 'school',
    route: '/about',
  },
  {
    label: 'LANGUAGES',
    value: 'English · French',
    detail: 'Bilingual fluent communication for international engineering teams, documentation, and technical demos.',
    icon: 'translate',
    route: '/contact',
  },
  {
    label: 'RECOGNITION',
    value: 'Math Olympiad Gold · TIC Finalist',
    detail: 'Nolanga Math Olympiad Gold (2022) & Bronze (2021), plus back-to-back TIC Summit Finalist (2021 & 2022).',
    icon: 'emoji_events',
    route: '/about',
  },
];

export const AWARDS: AwardItem[] = [
  {
    title: 'Nolanga Math Olympiad',
    achievement: 'Gold Medal (2022) & Bronze Medal (2021)',
    years: '2021 – 2022',
    icon: 'workspace_premium',
    details:
      'Top national placement in competitive mathematics, sharpening formal reasoning, optimization, and analytical modeling.',
  },
  {
    title: 'TIC Summit',
    achievement: 'National Finalist',
    years: '2021 & 2022',
    icon: 'emoji_events',
    details:
      'Selected twice among top student technology innovators in Cameroon for applied software prototyping and pitching.',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    label: 'Email',
    value: 'foningxavier@gmail.com',
    href: 'mailto:foningxavier@gmail.com',
    copyable: true,
    icon: 'mail',
    hint: 'Click to copy or open mail client',
  },
  {
    label: 'Phone',
    value: '+237 697 492 591 / +237 677 186 087',
    href: 'tel:+237697492591',
    copyable: true,
    icon: 'call',
    hint: 'Direct mobile & WhatsApp',
  },
  {
    label: 'Location',
    value: 'Yaoundé Quartier Général, BP0 1QG, Cameroon',
    icon: 'location_on',
    hint: '3.8480° N, 11.5021° E · WAT (UTC+1)',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/foning-luc-xavier-b11a84291',
    href: 'https://www.linkedin.com/in/foning-luc-xavier-b11a84291',
    icon: 'public',
    hint: 'Open professional profile',
  },
];
