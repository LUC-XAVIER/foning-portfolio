import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';

interface MeshNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  accent: boolean;
}

@Component({
  selector: 'app-biometric-canvas',
  standalone: true,
  templateUrl: './biometric-canvas.component.html',
  styleUrl: './biometric-canvas.component.scss',
})
export class BiometricCanvasComponent implements AfterViewInit, OnDestroy {
  @Input() intensity: 'hero' | 'subtle' = 'hero';
  @ViewChild('meshCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly themeService = inject(ThemeService);
  private ctx: CanvasRenderingContext2D | null = null;
  private nodes: MeshNode[] = [];
  private animationId = 0;
  private width = 0;
  private height = 0;
  private pointer = { x: -9999, y: -9999, active: false };
  private pulseRadius = 0;
  private resizeObserver: ResizeObserver | null = null;

  private readonly onPointerMove = (e: MouseEvent) => {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    this.pointer.x = e.clientX - rect.left;
    this.pointer.y = e.clientY - rect.top;
    this.pointer.active =
      this.pointer.x >= 0 &&
      this.pointer.y >= 0 &&
      this.pointer.x <= rect.width &&
      this.pointer.y <= rect.height;
  };

  private readonly onPointerLeave = () => {
    this.pointer.active = false;
  };

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) return;

    this.resizeCanvas();
    this.initNodes();

    this.resizeObserver = new ResizeObserver(() => {
      this.resizeCanvas();
      this.initNodes();
    });
    if (canvas.parentElement) {
      this.resizeObserver.observe(canvas.parentElement);
    }

    window.addEventListener('mousemove', this.onPointerMove, { passive: true });
    window.addEventListener('mouseleave', this.onPointerLeave);

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      this.drawFrame(0);
    } else {
      this.loop(0);
    }
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
    this.resizeObserver?.disconnect();
    window.removeEventListener('mousemove', this.onPointerMove);
    window.removeEventListener('mouseleave', this.onPointerLeave);
  }

  private resizeCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    const parent = canvas.parentElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = parent ? parent.clientWidth : window.innerWidth;
    this.height = parent ? parent.clientHeight : window.innerHeight;
    canvas.width = Math.max(1, Math.floor(this.width * dpr));
    canvas.height = Math.max(1, Math.floor(this.height * dpr));
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private initNodes(): void {
    const baseCount = this.intensity === 'hero' ? 68 : 34;
    const areaFactor = Math.min(1.25, Math.max(0.55, (this.width * this.height) / (1280 * 720)));
    const count = Math.round(baseCount * areaFactor);

    this.nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      radius: idx % 5 === 0 ? 3.2 : 2.1,
      phase: Math.random() * Math.PI * 2,
      accent: idx % 3 === 0,
    }));
  }

  private loop = (timestamp: number): void => {
    this.drawFrame(timestamp);
    this.animationId = requestAnimationFrame(this.loop);
  };

  private drawFrame(time: number): void {
    const ctx = this.ctx;
    if (!ctx || this.width === 0 || this.height === 0) return;

    const isDark = this.themeService.isDark();
    const maxDist = this.intensity === 'hero' ? 165 : 130;
    const alphaScale = this.intensity === 'hero' ? 1 : 0.55;

    ctx.clearRect(0, 0, this.width, this.height);

    // Expanding biometric scan wave
    const maxPulse = Math.hypot(this.width, this.height) * 0.62;
    this.pulseRadius = (this.pulseRadius + 1.35) % maxPulse;
    const cx = this.width * 0.72;
    const cy = this.height * 0.42;

    if (this.intensity === 'hero') {
      const waveAlpha = Math.max(0, 1 - this.pulseRadius / maxPulse) * (isDark ? 0.24 : 0.16);
      ctx.beginPath();
      ctx.arc(cx, cy, this.pulseRadius, 0, Math.PI * 2);
      ctx.strokeStyle = isDark
        ? `rgba(56, 217, 245, ${waveAlpha.toFixed(3)})`
        : `rgba(18, 84, 214, ${waveAlpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // Update node positions
    for (const node of this.nodes) {
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < -12) node.x = this.width + 12;
      if (node.x > this.width + 12) node.x = -12;
      if (node.y < -12) node.y = this.height + 12;
      if (node.y > this.height + 12) node.y = -12;

      if (this.pointer.active) {
        const dx = this.pointer.x - node.x;
        const dy = this.pointer.y - node.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 14 && dist < 210) {
          node.x += (dx / dist) * 0.45;
          node.y += (dy / dist) * 0.45;
        }
      }
    }

    // Draw triangulation edges & subtle facets
    for (let i = 0; i < this.nodes.length; i++) {
      const a = this.nodes[i];
      for (let j = i + 1; j < this.nodes.length; j++) {
        const b = this.nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxDist) {
          const proximity = 1 - dist / maxDist;
          const lineAlpha = proximity * (isDark ? 0.44 : 0.28) * alphaScale;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle =
            a.accent || b.accent
              ? isDark
                ? `rgba(56, 217, 245, ${lineAlpha.toFixed(3)})`
                : `rgba(8, 145, 178, ${lineAlpha.toFixed(3)})`
              : isDark
                ? `rgba(76, 125, 255, ${lineAlpha.toFixed(3)})`
                : `rgba(18, 84, 214, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = proximity > 0.65 ? 1.45 : 0.9;
          ctx.stroke();
        }
      }

      // Pointer tether lines
      if (this.pointer.active) {
        const pDist = Math.hypot(a.x - this.pointer.x, a.y - this.pointer.y);
        if (pDist < 190) {
          const pAlpha = (1 - pDist / 190) * (isDark ? 0.62 : 0.42);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(this.pointer.x, this.pointer.y);
          ctx.strokeStyle = isDark
            ? `rgba(56, 217, 245, ${pAlpha.toFixed(3)})`
            : `rgba(18, 84, 214, ${pAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }
    }

    // Draw biometric landmark vertices
    for (const node of this.nodes) {
      const pulseDist = Math.abs(Math.hypot(node.x - cx, node.y - cy) - this.pulseRadius);
      const isIlluminated = this.intensity === 'hero' && pulseDist < 28;
      const breathe = 0.85 + Math.sin(time * 0.0022 + node.phase) * 0.22;
      const r = node.radius * (isIlluminated ? 1.55 : breathe);

      // Outer halo
      if (node.accent || isIlluminated) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(56, 217, 245, ${isIlluminated ? 0.28 : 0.14})`
          : `rgba(18, 84, 214, ${isIlluminated ? 0.2 : 0.1})`;
        ctx.fill();
      }

      // Crisp core vertex
      ctx.beginPath();
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      ctx.fillStyle = node.accent
        ? isDark
          ? `rgba(56, 217, 245, ${(0.92 * alphaScale).toFixed(2)})`
          : `rgba(8, 145, 178, ${(0.85 * alphaScale).toFixed(2)})`
        : isDark
          ? `rgba(120, 162, 255, ${(0.85 * alphaScale).toFixed(2)})`
          : `rgba(11, 42, 111, ${(0.68 * alphaScale).toFixed(2)})`;
      ctx.fill();
    }
  }
}
