import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { ProjectItem } from '../../../core/models/portfolio.models';
import { TechLogoComponent } from '../tech-logo/tech-logo.component';

@Component({
  selector: 'app-project-detail-modal',
  standalone: true,
  imports: [TechLogoComponent],
  templateUrl: './project-detail-modal.component.html',
  styleUrl: './project-detail-modal.component.scss',
})
export class ProjectDetailModalComponent {
  @Input() project: ProjectItem | null = null;
  @Output() close = new EventEmitter<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.project) {
      this.close.emit();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.close.emit();
    }
  }
}
