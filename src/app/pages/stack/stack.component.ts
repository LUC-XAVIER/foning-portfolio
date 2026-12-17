import { Component, signal } from '@angular/core';
import { TECH_STACK_CATEGORIES } from '../../core/data/tech-stack.data';
import { TechItem } from '../../core/models/portfolio.models';
import { SwipeDeckComponent } from '../../shared/components/swipe-deck/swipe-deck.component';
import { TechLogoComponent } from '../../shared/components/tech-logo/tech-logo.component';
import { TiltGlowDirective } from '../../shared/directives/tilt-glow.directive';

@Component({
  selector: 'app-stack',
  standalone: true,
  imports: [SwipeDeckComponent, TechLogoComponent, TiltGlowDirective],
  templateUrl: './stack.component.html',
  styleUrl: './stack.component.scss',
})
export class StackComponent {
  readonly categories = TECH_STACK_CATEGORIES;
  readonly activeIndex = signal(0);
  readonly hoveredTech = signal<TechItem | null>(null);

  selectCategory(index: number): void {
    this.activeIndex.set(index);
    this.hoveredTech.set(null);
  }

  onTechHover(item: TechItem | null): void {
    this.hoveredTech.set(item);
  }
}
