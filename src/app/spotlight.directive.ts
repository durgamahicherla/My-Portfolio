import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appSpotlight]'
})
export class SpotlightDirective {
  constructor(private el: ElementRef<HTMLElement>) {
    el.nativeElement.classList.add('spot');
  }

  @HostListener('mousemove', ['$event'])
  onMove(e: MouseEvent) {
    const node = this.el.nativeElement;
    const r = node.getBoundingClientRect();
    node.style.setProperty('--mx', e.clientX - r.left + 'px');
    node.style.setProperty('--my', e.clientY - r.top + 'px');
  }
}