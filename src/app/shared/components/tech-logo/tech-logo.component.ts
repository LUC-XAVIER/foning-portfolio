import { Component, Input, computed, signal } from '@angular/core';

interface LogoSpec {
  type: 'devicon' | 'svg';
  className?: string;
  color?: string;
  svgKey?: string;
}

const LOGO_MAP: Record<string, LogoSpec> = {
  python: { type: 'devicon', className: 'devicon-python-plain colored' },
  java: { type: 'devicon', className: 'devicon-java-plain colored' },
  typescript: { type: 'devicon', className: 'devicon-typescript-plain colored' },
  javascript: { type: 'devicon', className: 'devicon-javascript-plain colored' },
  r: { type: 'devicon', className: 'devicon-r-plain colored' },
  html: { type: 'devicon', className: 'devicon-html5-plain colored' },
  html5: { type: 'devicon', className: 'devicon-html5-plain colored' },
  css: { type: 'devicon', className: 'devicon-css3-plain colored' },
  css3: { type: 'devicon', className: 'devicon-css3-plain colored' },
  angular: { type: 'devicon', className: 'devicon-angular-plain colored' },
  'angular 19': { type: 'devicon', className: 'devicon-angular-plain colored' },
  fastapi: { type: 'devicon', className: 'devicon-fastapi-plain colored' },
  django: { type: 'devicon', className: 'devicon-django-plain colored' },
  'django rest': { type: 'devicon', className: 'devicon-django-plain colored' },
  spring: { type: 'devicon', className: 'devicon-spring-original colored' },
  'spring boot': { type: 'devicon', className: 'devicon-spring-original colored' },
  nodejs: { type: 'devicon', className: 'devicon-nodejs-plain colored' },
  'node.js': { type: 'devicon', className: 'devicon-nodejs-plain colored' },
  express: { type: 'devicon', className: 'devicon-express-original' },
  flutter: { type: 'devicon', className: 'devicon-flutter-plain colored' },
  react: { type: 'devicon', className: 'devicon-react-original colored' },
  'react native': { type: 'devicon', className: 'devicon-react-original colored' },
  postgresql: { type: 'devicon', className: 'devicon-postgresql-plain colored' },
  mysql: { type: 'devicon', className: 'devicon-mysql-original colored' },
  mongodb: { type: 'devicon', className: 'devicon-mongodb-plain colored' },
  docker: { type: 'devicon', className: 'devicon-docker-plain colored' },
  ubuntu: { type: 'devicon', className: 'devicon-ubuntu-plain colored' },
  'linux (ubuntu)': { type: 'devicon', className: 'devicon-ubuntu-plain colored' },
  git: { type: 'devicon', className: 'devicon-git-plain colored' },
  vscode: { type: 'devicon', className: 'devicon-vscode-plain colored' },
  'vs code': { type: 'devicon', className: 'devicon-vscode-plain colored' },
  pycharm: { type: 'devicon', className: 'devicon-pycharm-plain colored' },
  intellij: { type: 'devicon', className: 'devicon-intellij-plain colored' },
  anaconda: { type: 'devicon', className: 'devicon-anaconda-original colored' },
  rstudio: { type: 'devicon', className: 'devicon-rstudio-plain colored' },
  azure: { type: 'devicon', className: 'devicon-azure-plain colored' },
  'azure ai · genai': { type: 'devicon', className: 'devicon-azure-plain colored' },

  // Custom Vector Tech Emblems for AI / ML / Biometrics / Specialized Tools
  deepface: { type: 'svg', svgKey: 'biometric', color: '#38d9f5' },
  arcface: { type: 'svg', svgKey: 'biometric', color: '#4c7dff' },
  faiss: { type: 'svg', svgKey: 'vector', color: '#38d9f5' },
  rag: { type: 'svg', svgKey: 'rag', color: '#7c5cff' },
  langchain: { type: 'svg', svgKey: 'chain', color: '#10b981' },
  'langchain & langgraph': { type: 'svg', svgKey: 'chain', color: '#10b981' },
  embeddings: { type: 'svg', svgKey: 'vector', color: '#7c5cff' },
  tesseract: { type: 'svg', svgKey: 'ocr', color: '#4c7dff' },
  'tesseract ocr': { type: 'svg', svgKey: 'ocr', color: '#4c7dff' },
  lbpsvm: { type: 'svg', svgKey: 'shield', color: '#10b981' },
  'lbp + svm': { type: 'svg', svgKey: 'shield', color: '#10b981' },
  pgvector: { type: 'svg', svgKey: 'pgvector', color: '#336791' },
  cicd: { type: 'svg', svgKey: 'cicd', color: '#f59e0b' },
  'ci/cd': { type: 'svg', svgKey: 'cicd', color: '#f59e0b' },
  airbyte: { type: 'svg', svgKey: 'airbyte', color: '#615eff' },
  cursor: { type: 'svg', svgKey: 'cursor', color: '#38d9f5' },
  visualparadigm: { type: 'svg', svgKey: 'uml', color: '#ef4444' },
  'visual paradigm': { type: 'svg', svgKey: 'uml', color: '#ef4444' },
  agents: { type: 'svg', svgKey: 'agents', color: '#38d9f5' },
  vision: { type: 'svg', svgKey: 'vision', color: '#4c7dff' },
  websockets: { type: 'svg', svgKey: 'chain', color: '#38d9f5' },
};

@Component({
  selector: 'app-tech-logo',
  standalone: true,
  templateUrl: './tech-logo.component.html',
  styleUrl: './tech-logo.component.scss',
})
export class TechLogoComponent {
  private readonly _key = signal('');

  @Input() set key(val: string) {
    this._key.set((val || '').trim().toLowerCase());
  }

  @Input() set name(val: string) {
    if (!this._key()) {
      this._key.set((val || '').trim().toLowerCase());
    }
  }

  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  readonly spec = computed<LogoSpec>(() => {
    const k = this._key();
    return LOGO_MAP[k] ?? { type: 'svg', svgKey: 'default', color: '#4c7dff' };
  });
}
