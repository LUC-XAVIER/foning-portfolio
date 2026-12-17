import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DASHBOARD_TELEMETRY, HERO_PROFILE } from '../../core/data/profile.data';
import { BiometricCanvasComponent } from '../../shared/components/biometric-canvas/biometric-canvas.component';
import { TechLogoComponent } from '../../shared/components/tech-logo/tech-logo.component';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';
import { TiltGlowDirective } from '../../shared/directives/tilt-glow.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    BiometricCanvasComponent,
    TechLogoComponent,
    TiltGlowDirective,
    MagneticDirective,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly profile = HERO_PROFILE;
  readonly telemetry = DASHBOARD_TELEMETRY;
  readonly spotlightStack = ['Python', 'Angular', 'FastAPI', 'ArcFace', 'FAISS', 'Flutter'];

  readonly quickPortals = [
    {
      code: '01',
      title: 'Swipeable Projects',
      metric: '9 Systems',
      hint: 'Browse AI/ML, Fintech & Mobile apps in an interactive 3D card deck.',
      icon: 'layers',
      route: '/projects',
    },
    {
      code: '02',
      title: 'Tech Stack Logos',
      metric: '6 Categories',
      hint: 'Switch through Languages, Biometrics, Vector Stores & DevOps with official logos.',
      icon: 'memory',
      route: '/stack',
    },
    {
      code: '03',
      title: 'Deep-Dive Case Studies',
      metric: 'KYC · FinReg',
      hint: 'Inspect live verification & RAG pipelines, architecture, and internship impact.',
      icon: 'hub',
      route: '/experience',
    },
  ];
}
