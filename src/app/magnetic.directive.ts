import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appMagnetic]'
})
export class MagneticDirective {
  @Input() strength = 0.3;

  constructor(private el: ElementRef<HTMLElement>) {}

  @HostListener('mousemove', ['$event'])
  onMove(e: MouseEvent) {
    const node = this.el.nativeElement;
    const r = node.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    node.style.transform = `translate(${x * this.strength}px, ${y * this.strength}px)`;
  }

  @HostListener('mouseleave')
  onLeave() {
    this.el.nativeElement.style.transform = '';
  }
}