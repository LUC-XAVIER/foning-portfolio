# Foning Portfolio — Modular Angular Application

Personal developer portfolio for **FONING LACKMATA Luc-Xavier** (5th-year Computer Science & Information Systems student & AI/ML + Full-Stack Engineer), evolved from the Google Stitch **"Biometric Blueprint"** concept into a modular, multi-page, glassmorphic Angular application.

## Key Features

- **Multi-Page Modular Architecture:** Built with Angular standalone components, Signals, lazy-loaded routes, and smooth view transitions across 6 dedicated pages:
  - `/` — **Home & Glassmorphic Dashboard** with enhanced interactive biometric triangulation mesh animation, dedicated biometric portrait frame, and hover-reveal telemetry cards.
  - `/about` — **Engineering Profile, Awards, Education & Verified Certificates** with progressive hover-reveal cards.
  - `/experience` — **Industry Internships & Interactive Case Studies** (`Biometric KYC Platform` & `FinReg Regulatory RAG`) featuring animated pipeline flow diagrams and a 4-tab architecture inspector.
  - `/projects` — **3D Swipeable Projects Deck** (drag/swipe, arrow buttons, keyboard navigation) + Hover Grid toggle + Glassmorphic **Project Detail Modal** for all 9 systems.
  - `/stack` — **Swipeable Tech Stack Deck** displaying **official technology logos** (Devicon + custom technical AI/Biometric SVGs) with a live hover inspector bar.
  - `/contact` — **Contact & Inquiry Hub** with one-click copy-to-clipboard channels and a reactive inquiry form.
- **Dual Theme (Dark & Light):** Smooth 300ms theme switching persisted in `localStorage`, tailored for WCAG contrast and frosted glassmorphism (`backdrop-filter: blur(...)`).
- **Motion & Accessibility:** 3D hover tilt with cursor-tracking radial spotlight glow, magnetic CTA buttons, and full `prefers-reduced-motion` support.

## Replacing the Portrait Placeholder

The Home page includes a dedicated biometric portrait frame currently using `public/assets/profile-placeholder.svg`. To use your own photo:

1. Add your portrait image (e.g. `public/assets/profile.jpg` or `.png`).
2. Update the `<img src="assets/profile-placeholder.svg" ... />` path in `src/app/pages/home/home.component.html`.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:4200)
npm start

# Build for development
npm run build -- --configuration development

# Build for production
npm run build
```

## Project Structure

```text
src/app/
├── core/
│   ├── data/          # Structured datasets (profile, education, experience, case studies, projects, stack)
│   ├── models/        # TypeScript interfaces
│   └── services/      # Signal-based ThemeService
├── layout/
│   ├── shell/         # Collapsible glassmorphic sidebar, mobile drawer, router stage & footer
│   └── theme-toggle/  # Animated dark/light theme toggle
├── shared/
│   ├── components/    # BiometricCanvas, SwipeDeck, TechLogo, ProjectDetailModal
│   └── directives/    # TiltGlowDirective, MagneticDirective
└── pages/
    ├── home/
    ├── about/
    ├── experience/
    ├── projects/
    ├── stack/
    └── contact/
```
