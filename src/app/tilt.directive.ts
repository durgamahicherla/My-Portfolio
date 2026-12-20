import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appTilt]'
})
export class TiltDirective {
  @Input() tiltMax = 8;   // degrees

  constructor(private el: ElementRef<HTMLElement>) {}

  @HostListener('mouseenter')
  onEnter() {
    this.el.nativeElement.style.transition = 'transform 0.12s ease-out';
  }

  @HostListener('mousemove', ['$event'])
  onMove(e: MouseEvent) {
    if (window.matchMedia('(hover: none)').matches) return;
    const node = this.el.nativeElement;
    const r = node.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    node.style.transform =
      `perspective(900px) rotateX(${-py * this.tiltMax}deg) rotateY(${px * this.tiltMax}deg) translateY(-6px)`;
  }

  @HostListener('mouseleave')
  onLeave() {
    const node = this.el.nativeElement;
    node.style.transition = 'transform 0.5s ease';
    node.style.transform = '';
    setTimeout(() => (node.style.transition = ''), 500);
  }
}