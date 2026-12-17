import { Component, signal } from '@angular/core';
import { CASE_STUDIES } from '../../core/data/case-studies.data';
import { EXPERIENCE_LIST } from '../../core/data/experience.data';
import { TechLogoComponent } from '../../shared/components/tech-logo/tech-logo.component';
import { TiltGlowDirective } from '../../shared/directives/tilt-glow.directive';

type CaseTab = 'problem' | 'solution' | 'architecture' | 'stack';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [TechLogoComponent, TiltGlowDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  readonly experiences = EXPERIENCE_LIST;
  readonly caseStudies = CASE_STUDIES;

  readonly pinnedExpId = signal<string | null>('openxtech');
  readonly activeTabs = signal<Record<string, CaseTab>>({
    'biometric-kyc': 'problem',
    'finreg-rag': 'problem',
  });

  readonly tabOptions: { id: CaseTab; label: string }[] = [
    { id: 'problem', label: 'Problem' },
    { id: 'solution', label: 'Solution' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'stack', label: 'Stack' },
  ];

  togglePin(id: string): void {
    this.pinnedExpId.update((cur) => (cur === id ? null : id));
  }

  getTab(studyId: string): CaseTab {
    return this.activeTabs()[studyId] ?? 'problem';
  }

  setTab(studyId: string, tab: CaseTab): void {
    this.activeTabs.update((cur) => ({ ...cur, [studyId]: tab }));
  }
}
