import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';
import { HERO_PROFILE } from '../../core/data/profile.data';

interface NavItem {
  label: string;
  route: string;
  icon: string;
  code: string;
  exact?: boolean;
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ThemeToggleComponent],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  readonly profile = HERO_PROFILE;
  readonly sidebarCollapsed = signal(false);
  readonly mobileMenuOpen = signal(false);

  readonly navItems: NavItem[] = [
    { label: 'Dashboard', route: '/', icon: 'dashboard', code: '00', exact: true },
    { label: 'About', route: '/about', icon: 'person', code: '01' },
    { label: 'Experience', route: '/experience', icon: 'work_history', code: '02' },
    { label: 'Projects', route: '/projects', icon: 'layers', code: '03' },
    { label: 'Tech Stack', route: '/stack', icon: 'memory', code: '04' },
    { label: 'Contact', route: '/contact', icon: 'alternate_email', code: '05' },
  ];

  toggleCollapse(): void {
    this.sidebarCollapsed.update((v) => !v);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
