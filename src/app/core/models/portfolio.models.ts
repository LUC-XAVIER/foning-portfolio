export type ThemeMode = 'dark' | 'light';

export type ProjectCategory = 'All' | 'AI / ML' | 'Full-Stack' | 'Data & Systems';

export interface TelemetryMetric {
  label: string;
  value: string;
  detail: string;
  icon: string;
  route?: string;
}

export interface AwardItem {
  title: string;
  achievement: string;
  years: string;
  icon: string;
  details: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  highlights: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  year: string;
  category: string;
  icon: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  sector: string;
  role: string;
  period: string;
  shortHook: string;
  highlights: string[];
  stack: string[];
}

export interface PipelineStep {
  label: string;
  sublabel: string;
  icon: string;
}

export interface CaseStudyItem {
  id: string;
  code: string;
  badge: string;
  title: string;
  shortSummary: string;
  pipelineTitle: string;
  pipelineSteps: PipelineStep[];
  problemTitle: string;
  problem: string;
  solutionTitle: string;
  solution: string;
  architectureTitle: string;
  architecture: string;
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortHook: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  accentColor: string;
  icon: string;
  featured?: boolean;
}

export interface TechItem {
  name: string;
  logoKey: string;
  role: string;
  usedIn: string;
}

export interface TechCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  accent: string;
  items: TechItem[];
  note?: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href?: string;
  copyable?: boolean;
  icon: string;
  hint: string;
}
