import { Component, signal } from '@angular/core';
import { AWARDS, HERO_PROFILE } from '../../core/data/profile.data';
import { CERTIFICATES_LIST, EDUCATION_LIST } from '../../core/data/education.data';
import { TiltGlowDirective } from '../../shared/directives/tilt-glow.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [TiltGlowDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly profile = HERO_PROFILE;
  readonly awards = AWARDS;
  readonly education = EDUCATION_LIST;
  readonly certificates = CERTIFICATES_LIST;
  readonly bioExpanded = signal(false);

  toggleBio(): void {
    this.bioExpanded.update((v) => !v);
  }
}
