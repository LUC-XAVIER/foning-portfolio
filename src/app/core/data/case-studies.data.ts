import { CaseStudyItem } from '../models/portfolio.models';

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'biometric-kyc',
    code: 'CASE STUDY 01',
    badge: '2026 · PRODUCTION SAAS',
    title: 'Biometric KYC Platform',
    shortSummary:
      'Multi-tenant identity verification SaaS for microfinance institutions with face matching, OCR, liveness anti-spoofing, 2FA, and mobile money billing.',
    pipelineTitle: 'VERIFICATION PIPELINE',
    pipelineSteps: [
      { label: 'NIC / Face', sublabel: 'OCR + Capture', icon: 'badge' },
      { label: 'LBP + SVM', sublabel: 'Anti-Spoofing', icon: 'verified_user' },
      { label: 'ArcFace + FAISS', sublabel: 'Vector Match', icon: 'fingerprint' },
    ],
    problemTitle: 'Manual onboarding & spoofing vulnerability',
    problem:
      'Microfinance institutions (MFIs) often verify National Identity Cards (NIC) and passports manually, leading to slow onboarding, inconsistent audit trails, and vulnerability to photo-replay or printed-image spoofing.',
    solutionTitle: 'Automated multi-stage biometric verification SaaS',
    solution:
      'Designed a multi-tenant KYC API and dashboard that extracts NIC fields with Tesseract OCR, validates physical liveness via LBP+SVM anti-spoofing, and verifies facial embeddings using DeepFace/ArcFace indexed in FAISS/pgvector—wrapped with 2FA, encryption, and Campay mobile money subscription tiers.',
    architectureTitle: 'End-to-end multi-tenant verification flow',
    architecture:
      'Angular 19 client → FastAPI gateway (JWT + 2FA + tenant isolation) → Tesseract OCR extraction + LBP+SVM liveness filter + DeepFace/ArcFace embedding engine → FAISS / pgvector similarity search + Campay billing webhooks.',
    stack: ['FastAPI', 'DeepFace', 'ArcFace', 'Tesseract OCR', 'LBP + SVM', 'FAISS', 'pgvector', 'Angular', 'PostgreSQL'],
  },
  {
    id: 'finreg-rag',
    code: 'CASE STUDY 02',
    badge: 'IN PROGRESS · FINTECH AI',
    title: 'Regulatory RAG Assistant (FinReg)',
    shortSummary:
      'Retrieval-Augmented Generation assistant over CEMAC, COBAC, and BEAC regulatory documents with article-aware chunking and NVIDIA Nemotron synthesis.',
    pipelineTitle: 'RETRIEVAL PIPELINE',
    pipelineSteps: [
      { label: 'Article Chunks', sublabel: 'Clause-Aware', icon: 'article' },
      { label: 'FAISS Index', sublabel: 'Multilingual', icon: 'hub' },
      { label: 'Nemotron LLM', sublabel: 'Cited Synthesis', icon: 'auto_awesome' },
    ],
    problemTitle: 'Dense legal texts & fragmented search',
    problem:
      'Compliance teams at Central African financial institutions must cross-reference hundreds of COBAC, CEMAC, and BEAC regulatory articles. Naive fixed-size text splitting breaks legal clauses and loses citation boundaries.',
    solutionTitle: 'Clause-preserving retrieval with traceable citations',
    solution:
      'Implemented article-aware legal chunking paired with multilingual dense embeddings and FAISS vector indexing, feeding high-precision context windows into NVIDIA Nemotron for accurate, citation-backed regulatory answers.',
    architectureTitle: 'Regulatory ingestion & grounded synthesis pipeline',
    architecture:
      'PDF/DOCX ingestion (uv + Python) → Structural legal parser (Title / Chapter / Article metadata) → Multilingual Embeddings → FAISS vector index → Grounded NVIDIA Nemotron synthesis with exact article citations.',
    stack: ['Python', 'FAISS', 'RAG', 'Embeddings', 'LangChain & LangGraph'],
  },
];
