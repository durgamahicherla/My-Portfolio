import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

@Directive({
  selector: '[appCountUp]'
})
export class CountUpDirective implements OnInit, OnDestroy {
  @Input('appCountUp') target = 0;
  @Input() decimals = 0;
  @Input() duration = 1400;   // ms

  private observer?: IntersectionObserver;
  private raf = 0;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit() {
    const node = this.el.nativeElement;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.textContent = this.target.toFixed(this.decimals);
      return;
    }

    node.textContent = (0).toFixed(this.decimals);
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.run();
        this.observer?.disconnect();
      }
    }, { threshold: 0.4 });
    this.observer.observe(node);
  }

  private run() {
    const node = this.el.nativeElement;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / this.duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);   // ease-out
      node.textContent = (this.target * eased).toFixed(this.decimals);
      if (t < 1) { this.raf = requestAnimationFrame(step); }
    };
    this.raf = requestAnimationFrame(step);
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.raf);
    this.observer?.disconnect();
  }
}