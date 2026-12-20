
import { Component } from '@angular/core';

interface Project {
  badge: string;
  icon: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  github: string;
  live?: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      badge: 'Full-Stack Application',
      icon: '🔍',
      title: 'FindBack',
      description:
        'A full-stack Lost and Found platform that helps users report, discover, and recover lost items with image uploads, smart filtering, and status tracking.',
        image: 'assets/projects/Findback_image.png',
      techStack: [
        'Angular 18',
        'Java 17',
        'Spring Boot',
        'MySQL',
        'Cloudinary'
      ],
      github: 'https://github.com/durgamahicherla/FindBack',
      live: 'https://findback-two-alpha.vercel.app/'
    },
    {
      badge: 'Social Impact Platform',
      icon: '🍱',
      title: 'SharePlate',
      description:
        'A food donation platform connecting surplus food donors with local NGOs through donation management, city-based NGO matching, pickup scheduling, and donation tracking.',
        image: 'assets/projects/Shareplate_image.jpeg',
      techStack: [
        'Angular 18',
        'Java 17',
        'Spring Boot',
        'PostgreSQL',
        'REST API'
      ],
      github: 'https://github.com/durgamahicherla/SharePlate',
      live: 'https://shareplate-jade-delta.vercel.app/'
    },
    {
      badge: 'AI-Powered Application',
      icon: '🎓',
      title: 'VIDHA',
      description:
        'An AI-powered study planner designed to help students organize their learning goals and study schedules. AI integration and advanced features are being developed.',
        image: 'assets/projects/Vidha_image.jpeg',
      techStack: [
  'React',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Java 17',
  'Spring Boot',
  'REST APIs',
  'Gemini API'
],
      github: 'https://github.com/durgamahicherla/VIDHA',
      live: 'https://vidha-three.vercel.app/'
    }
  ];
}
