import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit, OnDestroy {
  firstName = 'Mahicherla Durga';
  lastName = 'Posi Lakshmi';
  intro = 'I build web apps with Java, Spring Boot and Angular, with clean REST APIs and responsive UIs.';
  photo = 'assets/photo.jpeg';   

  roles = ['Java Full Stack Developer', 'Spring Boot Developer', 'Angular Developer'];
  typed = '';
  private roleIndex = 0;
  private charIndex = 0;
  private deleting = false;
  private timer: any;

  ngOnInit() { this.type(); }
  ngOnDestroy() { clearTimeout(this.timer); }

  private type() {
    const current = this.roles[this.roleIndex];
    if (!this.deleting) {
      this.charIndex++;
      this.typed = current.slice(0, this.charIndex);
      if (this.charIndex === current.length) {
        this.deleting = true;
        this.timer = setTimeout(() => this.type(), 1500);
        return;
      }
    } else {
      this.charIndex--;
      this.typed = current.slice(0, this.charIndex);
      if (this.charIndex === 0) {
        this.deleting = false;
        this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      }
    }
    this.timer = setTimeout(() => this.type(), this.deleting ? 40 : 80);
  }
}