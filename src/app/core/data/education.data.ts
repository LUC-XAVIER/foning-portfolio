import { CertificateItem, EducationItem } from '../models/portfolio.models';

export const EDUCATION_LIST: EducationItem[] = [
  {
    institution: 'Institut Saint Jean / Saint Jean Ingénieur',
    degree: "Master's in Software Engineering (5th Year, CS & IS)",
    period: '2024 – 2027',
    location: 'Yaoundé, Cameroon',
    highlights:
      'Specializing in software architecture, applied AI/ML, distributed systems, and enterprise information systems.',
  },
  {
    institution: 'Institut Prepavogt',
    degree: 'Foundation Studies in Science & Technology',
    period: '2022 – 2024',
    location: 'Yaoundé, Cameroon',
    highlights:
      'Intensive preparatory classes in higher mathematics, physics, computer science fundamentals, and engineering rigor.',
  },
  {
    institution: 'GBPHS Yaoundé',
    degree: 'GCE Advanced Level',
    period: '2022',
    location: 'Yaoundé, Cameroon',
    highlights: 'Strong focus on pure mathematics, applied sciences, and analytical problem solving.',
  },
  {
    institution: "Holy Cross Int'l College",
    degree: 'GCE Ordinary Level',
    period: '2020',
    location: 'Yaoundé, Cameroon',
    highlights: 'Foundational secondary education with honors in STEM subjects.',
  },
];

export const CERTIFICATES_LIST: CertificateItem[] = [
  {
    title: 'Develop AI Apps and Agents on Azure',
    issuer: 'Microsoft Azure · Badge & Credential',
    year: '2026',
    category: 'AI & Agents',
    icon: 'smart_toy',
    summary:
      'Building generative AI applications, autonomous tool-using agents, NLP workflows, and computer vision services on Azure.',
  },
  {
    title: 'SQL Associate',
    issuer: 'DataCamp',
    year: '2026',
    category: 'Data',
    icon: 'database',
    summary:
      'Verified proficiency in relational data modeling, analytical SQL queries, window functions, and database performance.',
  },
  {
    title: 'Python Developer Associate',
    issuer: 'DataCamp',
    year: '2026',
    category: 'Programming',
    icon: 'code',
    summary:
      'Production Python engineering, modular packaging, data pipelines, testing, and software design best practices.',
  },
  {
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman · Badge & Credential',
    year: '2025',
    category: 'APIs',
    icon: 'api',
    summary:
      'REST API design, automated request collections, environment workflows, authentication, and endpoint validation.',
  },
];
