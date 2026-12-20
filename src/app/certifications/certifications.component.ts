import { Component } from '@angular/core';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image?: string;   // src/assets/certs/ lo pettina image path
  link?: string;    // verify link (unte)
}

@Component({
  selector: 'app-certifications',
  templateUrl: './certifications.component.html',
  styleUrls: ['./certifications.component.css']
})
export class CertificationsComponent {
  // Nee real certificates matrame pettu
  certificates: Certificate[] = [
    { title: 'Full Stack Web Development Training - Certificate of Completion', issuer: 'Issued by Internshala Trainings', date: '26/2/2026', image: 'assets/cert1.jpg' },
    { title: 'Another Certificate', issuer: 'Issued by', date: 'Mon 2026' }
  ];

  selected: Certificate | null = null;

  open(c: Certificate) {
    if (c.image) { this.selected = c; }
  }
  close() { this.selected = null; }
}