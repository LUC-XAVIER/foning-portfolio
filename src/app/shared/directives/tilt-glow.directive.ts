import { Directive, ElementRef, HostListener, Input, inject } from '@angular/core';

@Directive({
  selector: '[appTiltGlow]',
  standalone: true,
  host: {
    class: 'tilt-glow-surface',
  },
})
export class TiltGlowDirective {
  @Input() tiltStrength = 6;
  @Input() disableTilt = false;

  private readonly el = inject(ElementRef<HTMLElement>);

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    node.style.setProperty('--mouse-x', `${x}px`);
    node.style.setProperty('--mouse-y', `${y}px`);

    if (!this.disableTilt && rect.width > 0 && rect.height > 0) {
      const rotateY = ((x / rect.width) - 0.5) * this.tiltStrength * 2;
      const rotateX = ((y / rect.height) - 0.5) * -this.tiltStrength * 2;
      node.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`;
    }
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    const node = this.el.nativeElement;
    if (!this.disableTilt) {
      node.style.transform = '';
    }
  }
}
