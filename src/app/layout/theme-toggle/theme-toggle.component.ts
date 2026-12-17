import { Component, Input, inject } from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  template: `
    <button
      type="button"
      class="theme-toggle glass-panel"
      [class.compact]="compact"
      (click)="themeService.toggle()"
      [attr.aria-label]="themeService.isDark() ? 'Switch to light theme' : 'Switch to dark theme'"
      [title]="themeService.isDark() ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
    >
      <span class="icon-orbit" [class.is-light]="!themeService.isDark()">
        <span class="material-symbols-outlined">
          {{ themeService.isDark() ? 'light_mode' : 'dark_mode' }}
        </span>
      </span>
      @if (!compact) {
        <span class="toggle-label mono">
          {{ themeService.isDark() ? 'DARK' : 'LIGHT' }}
        </span>
      }
    </button>
  `,
  styles: [
    `
      .theme-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.55rem;
        padding: 0.45rem 0.85rem;
        border-radius: var(--radius-full);
        color: var(--text-primary);
        transition: border-color 220ms ease, transform 220ms var(--ease-out-expo);

        &.compact {
          width: 42px;
          height: 42px;
          padding: 0;
        }

        &:hover {
          border-color: var(--secondary);
          transform: translateY(-1px);
        }
      }

      .icon-orbit {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--secondary);
        transition: transform 380ms var(--ease-spring);

        &.is-light {
          transform: rotate(180deg);
        }

        .material-symbols-outlined {
          font-size: 20px;
        }
      }

      .toggle-label {
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.08em;
      }
    `,
  ],
})
export class ThemeToggleComponent {
  @Input() compact = false;
  readonly themeService = inject(ThemeService);
}
