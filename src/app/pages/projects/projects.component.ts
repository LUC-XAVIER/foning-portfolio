import { Component, computed, signal } from '@angular/core';
import { PROJECTS_LIST } from '../../core/data/projects.data';
import { ProjectCategory, ProjectItem } from '../../core/models/portfolio.models';
import { ProjectDetailModalComponent } from '../../shared/components/project-detail-modal/project-detail-modal.component';
import { SwipeDeckComponent } from '../../shared/components/swipe-deck/swipe-deck.component';
import { TechLogoComponent } from '../../shared/components/tech-logo/tech-logo.component';
import { TiltGlowDirective } from '../../shared/directives/tilt-glow.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    SwipeDeckComponent,
    TechLogoComponent,
    ProjectDetailModalComponent,
    TiltGlowDirective,
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  readonly categories: ProjectCategory[] = ['All', 'AI / ML', 'Full-Stack', 'Data & Systems'];
  readonly selectedCategory = signal<ProjectCategory>('All');
  readonly viewMode = signal<'deck' | 'grid'>('deck');
  readonly activeDeckIndex = signal(0);
  readonly selectedProject = signal<ProjectItem | null>(null);

  readonly filteredProjects = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'All') return PROJECTS_LIST;
    return PROJECTS_LIST.filter((p) => p.category === cat);
  });

  setCategory(cat: ProjectCategory): void {
    this.selectedCategory.set(cat);
    this.activeDeckIndex.set(0);
  }

  openDetails(project: ProjectItem, event?: Event): void {
    event?.stopPropagation();
    this.selectedProject.set(project);
  }

  closeDetails(): void {
    this.selectedProject.set(null);
  }
}
