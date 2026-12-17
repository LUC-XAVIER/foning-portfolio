import { CommonModule } from '@angular/common';
import {
  Component,
  ContentChild,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  TemplateRef,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-swipe-deck',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './swipe-deck.component.html',
  styleUrl: './swipe-deck.component.scss',
})
export class SwipeDeckComponent<T = unknown> implements OnChanges {
  @Input({ required: true }) items: T[] = [];
  @Input() activeIndex = 0;
  @Input() label = 'Interactive card deck';
  @Input() minHeight = '420px';

  @Output() activeIndexChange = new EventEmitter<number>();

  @ContentChild(TemplateRef) cardTemplate!: TemplateRef<{
    $implicit: T;
    index: number;
    isActive: boolean;
  }>;

  readonly current = signal(0);
  readonly dragOffset = signal(0);
  readonly isDragging = signal(false);

  private pointerStartX = 0;
  private pointerActive = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items']) {
      const safe = Math.min(this.current(), Math.max(0, this.items.length - 1));
      this.current.set(safe);
    }
    if (changes['activeIndex'] && this.activeIndex >= 0 && this.activeIndex < this.items.length) {
      this.current.set(this.activeIndex);
    }
  }

  prev(): void {
    if (this.items.length <= 1) return;
    const nextIdx = (this.current() - 1 + this.items.length) % this.items.length;
    this.select(nextIdx);
  }

  next(): void {
    if (this.items.length <= 1) return;
    const nextIdx = (this.current() + 1) % this.items.length;
    this.select(nextIdx);
  }

  select(index: number): void {
    if (index < 0 || index >= this.items.length) return;
    this.current.set(index);
    this.activeIndexChange.emit(index);
  }

  onPointerDown(event: PointerEvent): void {
    if ((event.target as HTMLElement)?.closest('button, a, input')) {
      return;
    }
    this.pointerActive = true;
    this.isDragging.set(true);
    this.pointerStartX = event.clientX;
    this.dragOffset.set(0);
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.pointerActive) return;
    const delta = event.clientX - this.pointerStartX;
    this.dragOffset.set(Math.max(-180, Math.min(180, delta)));
  }

  onPointerUp(): void {
    if (!this.pointerActive) return;
    const offset = this.dragOffset();
    this.pointerActive = false;
    this.isDragging.set(false);
    this.dragOffset.set(0);

    if (offset < -52) {
      this.next();
    } else if (offset > 52) {
      this.prev();
    }
  }

  @HostListener('keydown.arrowleft')
  onArrowLeft(): void {
    this.prev();
  }

  @HostListener('keydown.arrowright')
  onArrowRight(): void {
    this.next();
  }

  getRelativeOffset(index: number): number {
    const total = this.items.length;
    if (total === 0) return 0;
    let diff = index - this.current();
    if (total > 2) {
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
    }
    return diff;
  }

  getCardStyle(index: number): Record<string, string> {
    const offset = this.getRelativeOffset(index);
    const abs = Math.abs(offset);
    const drag = offset === 0 ? this.dragOffset() : this.dragOffset() * 0.35;

    if (abs > 2) {
      return {
        opacity: '0',
        pointerEvents: 'none',
        transform: `translate3d(${offset > 0 ? 110 : -110}%, 0, -240px) scale(0.72)`,
        zIndex: '1',
      };
    }

    const tx = offset * 56;
    const scale = offset === 0 ? 1 : abs === 1 ? 0.87 : 0.76;
    const rotateY = offset * -11;
    const opacity = offset === 0 ? 1 : abs === 1 ? 0.62 : 0.22;
    const zIndex = String(30 - abs * 10);

    return {
      opacity: String(opacity),
      zIndex,
      transform: `translate3d(calc(${tx}% + ${drag}px), ${abs * 10}px, ${-abs * 75}px) scale(${scale}) rotateY(${rotateY}deg)`,
    };
  }
}
