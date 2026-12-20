import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';

interface Fact {
  value: number;
  decimals: number;
  suffix: string;
  label: string;
}

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {
  @ViewChild('block', { static: true }) block!: ElementRef<HTMLElement>;

  // Nee real intro tho marchu
  text = 'I am a final year student learning Java full stack development. I enjoy building clean REST APIs with Spring Boot and responsive interfaces with Angular, and I am looking for a fresher role where I can learn fast and ship real features.';

  // Nee real numbers matrame pettu
  facts: Fact[] = [
    { value: 3, decimals: 0, suffix: '', label: 'Projects built' },
    { value: 8.5, decimals: 1, suffix: '', label: 'CGPA' },
    { value: 5, decimals: 0, suffix: '+', label: 'Technologies used' }
  ];

  words: string[] = [];
  lit = 0;

  ngOnInit() {
    this.words = this.text.split(' ');
    this.update();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  update() {
    const rect = this.block.nativeElement.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(Math.max((vh * 0.85 - rect.top) / (vh * 0.45), 0), 1);
    this.lit = Math.round(progress * this.words.length);
  }
}