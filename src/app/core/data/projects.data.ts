import { ProjectItem } from '../models/portfolio.models';

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'biometric-kyc-platform',
    title: 'Biometric KYC Platform',
    badge: 'AI / ML · FINTECH',
    year: '2026',
    category: 'AI / ML',
    shortHook: 'Multi-tenant biometric identity verification SaaS for microfinance institutions.',
    summary:
      'Multi-tenant microfinance identity verification with face matching, OCR document extraction, liveness anti-spoofing, 2FA, encryption, and Campay mobile money tiers.',
    problem:
      'Manual NIC and passport checks slow down microfinance onboarding and leave institutions exposed to photo-replay and printed-image spoofing.',
    solution:
      'Built an automated FastAPI + Angular 19 SaaS integrating Tesseract OCR, LBP+SVM anti-spoofing, and DeepFace/ArcFace vector matching over FAISS & pgvector.',
    architecture:
      'Angular 19 SPA → FastAPI multi-tenant API → OCR + LBP+SVM Liveness + ArcFace Embeddings → FAISS/pgvector + Campay mobile money billing.',
    highlights: [
      'Sub-second facial similarity search via ArcFace embeddings & FAISS',
      'LBP+SVM liveness anti-spoofing guard against replay attacks',
      'Encrypted audit trails, 2FA tenant security & Campay subscription billing',
    ],
    stack: ['FastAPI', 'ArcFace', 'FAISS', 'Angular', 'PostgreSQL', 'Tesseract OCR'],
    accentColor: '#38d9f5',
    icon: 'fingerprint',
    featured: true,
  },
  {
    id: 'regulatory-rag-assistant',
    title: 'Regulatory RAG Assistant',
    badge: 'AI / ML · RAG',
    year: 'IN PROGRESS',
    category: 'AI / ML',
    shortHook: 'Clause-aware RAG compliance copilot for CEMAC, COBAC, and BEAC regulations.',
    summary:
      'CEMAC, COBAC, and BEAC regulatory assistant with article-aware chunking, multilingual embeddings, FAISS retrieval, and NVIDIA Nemotron synthesis.',
    problem:
      'Financial compliance officers spend hours cross-referencing dense legal articles where naive chunking breaks clause boundaries and loses citations.',
    solution:
      'Engineered an article-aware legal chunking pipeline with multilingual embeddings and FAISS search feeding NVIDIA Nemotron for cited answers.',
    architecture:
      'Python (uv) Legal Parser → Article-Aware Chunks → Multilingual Embeddings → FAISS Vector Store → NVIDIA Nemotron Grounded Synthesis.',
    highlights: [
      'Preserves legal Title, Chapter, and Article citation hierarchy',
      'Multilingual dense retrieval across French/English regulatory corpora',
      'Grounded synthesis powered by NVIDIA Nemotron',
    ],
    stack: ['Python', 'FAISS', 'RAG', 'Embeddings', 'LangChain & LangGraph'],
    accentColor: '#4c7dff',
    icon: 'gavel',
    featured: true,
  },
  {
    id: 'kamtok-analyzer',
    title: 'Pidgin English (Kamtok) Analyzer',
    badge: 'NLP · COMPILER',
    year: 'NLP',
    category: 'AI / ML',
    shortHook: 'Lexical & syntactic parser for Cameroonian Pidgin English with live Angular AST viewer.',
    summary:
      'Lexical and syntactic analyzer for Cameroonian Pidgin English (Kamtok) exposed via REST API with an interactive Angular parse viewer.',
    problem:
      'Low-resource languages like Cameroonian Pidgin English lack formal computational grammar tools and accessible parse visualizers.',
    solution:
      'Designed a custom tokenizer and grammar parser in Python, exposed via Django REST Framework and paired with an interactive Angular syntax tree explorer.',
    architecture:
      'Angular Parse Viewer → Django REST API → Custom Lexer & Recursive-Descent Syntactic Analyzer (Python).',
    highlights: [
      'Custom tokenization rules tailored for Kamtok morphology',
      'RESTful parsing endpoint returning structured syntax trees',
      'Interactive Angular visualizer for inspecting tokens and grammar errors',
    ],
    stack: ['Python', 'Django REST', 'Angular', 'TypeScript'],
    accentColor: '#7c5cff',
    icon: 'translate',
  },
  {
    id: 'student-deliberation-platform',
    title: 'Student Deliberation Platform',
    badge: 'SYSTEMS · UML',
    year: 'IN PROGRESS',
    category: 'Data & Systems',
    shortHook: 'End-to-end UML architecture for academic jury deliberation and grading workflows.',
    summary:
      'End-to-end system analysis and UML architecture modeling for academic jury deliberation workflows, grading rules, and role permissions.',
    problem:
      'University jury deliberations involve complex credit rules, compensation thresholds, and multi-role sign-offs prone to spreadsheet errors.',
    solution:
      'Produced comprehensive UML domain models, sequence diagrams, state machines, and role-permission matrices in Visual Paradigm for a scalable academic engine.',
    architecture:
      'Use-Case & Role Matrix → Domain Class Model → Jury Deliberation State Machine → Sequence & Deployment Blueprints.',
    highlights: [
      'Formalized academic grading, resit, and credit-compensation rules',
      'Role-based access modeling for Jury Presidents, Deans, and Registrars',
      'Complete Visual Paradigm UML specification ready for implementation',
    ],
    stack: ['Visual Paradigm', 'PostgreSQL', 'Java'],
    accentColor: '#38d9f5',
    icon: 'account_tree',
  },
  {
    id: 'credit-workflow-system',
    title: 'Credit Workflow Management System',
    badge: 'FULL-STACK · FINTECH',
    year: '9 ROLES',
    category: 'Full-Stack',
    shortHook: 'Multi-stage institutional credit approval engine supporting 9 distinct user roles.',
    summary:
      'Relational database design and multi-stage credit approval workflow supporting 9 distinct institutional roles, deployed on Cloudflare Pages.',
    problem:
      'Financial institutions need strict multi-level separation of duties across analysts, risk officers, branch managers, and credit committees.',
    solution:
      'Built a relational workflow engine with role-gated transitions, real-time dossier tracking, and a crisp Vite + TanStack frontend deployed on Cloudflare Pages.',
    architecture:
      'Vite + TanStack Client (Cloudflare Pages) → Role-Gated Approval State Machine → Normalized Relational Database.',
    highlights: [
      'Supports 9 distinct institutional roles with granular state transitions',
      'Normalized relational schema preserving complete approval audit logs',
      'Fast edge deployment on Cloudflare Pages',
    ],
    stack: ['TypeScript', 'JavaScript', 'PostgreSQL', 'CSS'],
    accentColor: '#10b981',
    icon: 'account_balance',
  },
  {
    id: 'realtime-messaging-app',
    title: 'Real-Time Messaging App',
    badge: 'MOBILE · REAL-TIME',
    year: '2025',
    category: 'Full-Stack',
    shortHook: 'Cross-platform instant messaging built with Flutter, Express, Node.js, and WebSockets.',
    summary:
      'Cross-platform instant messaging application built during the CENADI internship using Flutter, Express, Node.js, and WebSockets.',
    problem:
      'Internal teams needed a responsive, low-latency cross-platform chat experience with reliable live delivery states.',
    solution:
      'Engineered a Flutter mobile frontend paired with a Node.js/Express WebSocket server for instant bidirectional messaging and presence updates.',
    architecture:
      'Flutter Mobile Client ↔ WebSocket Channel ↔ Node.js + Express Event Broker & Persistence Layer.',
    highlights: [
      'Low-latency bidirectional messaging over WebSockets',
      'Responsive Flutter UI translated directly from Figma prototypes',
      'Delivered during the 2025 CENADI engineering internship',
    ],
    stack: ['Flutter', 'Node.js', 'Express', 'JavaScript'],
    accentColor: '#38d9f5',
    icon: 'forum',
  },
  {
    id: 'agronomic-study-carrots',
    title: 'Agronomic Study: Carrot Cultivation',
    badge: 'DATA SCIENCE · R',
    year: 'STATS',
    category: 'Data & Systems',
    shortHook: 'Multivariate statistical analysis of carrot crop yields using PCA, clustering & regression.',
    summary:
      'Multivariate statistical analysis of carrot cultivation yields using Principal Component Analysis (PCA), clustering, and logistic regression in R.',
    problem:
      'Agricultural yield datasets contain correlated soil, climate, and treatment variables that obscure key productivity drivers.',
    solution:
      'Applied PCA dimensionality reduction, hierarchical clustering, and logistic regression modeling in RStudio to isolate optimal cultivation profiles.',
    architecture:
      'Raw Agronomic Dataset → Data Cleaning (R) → PCA & Clustering → Logistic Regression Yield Predictor.',
    highlights: [
      'Principal Component Analysis (PCA) uncovering dominant yield factors',
      'Cluster segmentation of high-performing cultivation conditions',
      'Logistic regression classification for yield-tier prediction',
    ],
    stack: ['R', 'RStudio'],
    accentColor: '#f59e0b',
    icon: 'analytics',
  },
  {
    id: 'cofarm-supply-chain',
    title: 'Cofarm: Agricultural Supply Chain',
    badge: 'AGRITECH · OFFLINE-FIRST',
    year: '2025',
    category: 'Full-Stack',
    shortHook: 'Offline-first mobile platform with local-language audio, QR login & microcredit tracking.',
    summary:
      'Offline-syncing mobile platform with local-language audio announcements, QR login, microcredit tracking, and market/weather alerts.',
    problem:
      'Rural farmers face intermittent connectivity, literacy barriers, and fragmented access to market prices and microcredit records.',
    solution:
      'Built an offline-first React Native app backed by Spring Boot & PostgreSQL featuring QR onboarding, local-language audio alerts, and automatic conflict-safe sync.',
    architecture:
      'React Native Offline Store ↔ Sync Queue ↔ Spring Boot REST API → PostgreSQL.',
    highlights: [
      'Offline-first architecture with seamless reconnection sync',
      'Local-language audio announcements & frictionless QR code login',
      'Integrated microcredit tracking plus live weather & market price alerts',
    ],
    stack: ['React Native', 'Spring Boot', 'PostgreSQL', 'Java'],
    accentColor: '#10b981',
    icon: 'agriculture',
  },
  {
    id: 'med-connect-platform',
    title: 'Med-Connect: Doctor-Patient Platform',
    badge: 'HEALTHTECH · SECURITY',
    year: '2025',
    category: 'Full-Stack',
    shortHook: 'Encrypted medical record sharing with 2FA and patient-controlled doctor access.',
    summary:
      'Encrypted medical record sharing with 2FA, enabling patients to organize lab results and grant read-only searchable access to chosen doctors.',
    problem:
      'Patients carry scattered paper lab results between clinics while struggling to keep sensitive medical histories private and searchable.',
    solution:
      'Created an Angular + Express hybrid MongoDB/MySQL platform with end-to-end record encryption, 2FA, and revocable read-only doctor access tokens.',
    architecture:
      'Angular Client → Express Security Layer (2FA + Encryption) → MySQL (Auth/Permissions) + MongoDB (Medical Documents).',
    highlights: [
      'Patient-controlled, revocable read-only access for selected physicians',
      'Two-factor authentication (2FA) and encrypted medical records',
      'Polyglot persistence combining MySQL integrity with MongoDB document search',
    ],
    stack: ['Angular', 'Express', 'MongoDB', 'MySQL', 'TypeScript'],
    accentColor: '#4c7dff',
    icon: 'health_and_safety',
  },
];
