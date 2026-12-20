import { Directive, ElementRef, OnDestroy, OnInit } from '@angular/core';

@Directive({
  selector: '[appScramble]'
})
export class ScrambleDirective implements OnInit, OnDestroy {
  private finalText = '';
  private timer: any;
  private observer?: IntersectionObserver;
  private chars = '!<>-_/[]{}=+*^?#0123456789';

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit() {
    const node = this.el.nativeElement;
    this.finalText = node.textContent ?? '';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.run();
        this.observer?.disconnect();
      }
    });
    this.observer.observe(node);
  }

  private run() {
    const node = this.el.nativeElement;
    const len = this.finalText.length;
    const total = 28;
    let frame = 0;

    this.timer = setInterval(() => {
      frame++;
      const revealed = Math.floor((frame / total) * len);
      node.textContent = this.finalText
        .split('')
        .map((c, i) => (c === ' ' || i < revealed ? c : this.chars[Math.floor(Math.random() * this.chars.length)]))
        .join('');
      if (frame >= total) {
        clearInterval(this.timer);
        node.textContent = this.finalText;
      }
    }, 35);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
    this.observer?.disconnect();
  }
}