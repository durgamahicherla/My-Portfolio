import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  menuOpen = false;
  activeId = 'home';
  progress = 0;

  links = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

  toggle() { this.menuOpen = !this.menuOpen; }
  close() { this.menuOpen = false; }

  @HostListener('window:scroll')
  onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress = max > 0 ? (window.scrollY / max) * 100 : 0;
    let current = this.links[0].id;
    for (const link of this.links) {
      const el = document.getElementById(link.id);
      if (el && el.getBoundingClientRect().top <= 120) {
        current = link.id;
      }
    }
    // page bottom ki vellinappudu last section highlight
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
      current = this.links[this.links.length - 1].id;
    }
    this.activeId = current;
  }
}