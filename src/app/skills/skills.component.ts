
import { Component } from '@angular/core';

interface Skill {
  name: string;
  learning?: boolean;
}

interface SkillGroup {
  icon: string;
  title: string;
  subtitle: string;
  items: Skill[];
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {

  marquee = [
    'Java',
    'Spring Boot',
    'Angular',
    'React',
    'REST APIs',
    'MySQL',
    'PostgreSQL',
    'TypeScript',
    'Git',
    'Gemini API'
  ];

  marqueeItems = [...this.marquee, ...this.marquee];

  skillGroups: SkillGroup[] = [

    {
      icon: '☕',
      title: 'Programming',
      subtitle: 'Core development foundations',
      items: [
        { name: 'Java' },
        { name: 'Java 17' },
        { name: 'OOP' },
        { name: 'Collections' },
        { name: 'Exception Handling' },
        { name: 'Java 8 Streams', learning: true },
        { name: 'Multithreading', learning: true }
      ]
    },

    {
      icon: '⚙️',
      title: 'Backend Development',
      subtitle: 'Building APIs and business logic',
      items: [
        { name: 'Spring Boot' },
        { name: 'Spring Data JPA' },
        { name: 'Hibernate' },
        { name: 'REST APIs' },
        { name: 'Spring Security', learning: true },
        { name: 'JWT', learning: true }
      ]
    },

    {
      icon: '🎨',
      title: 'Frontend Development',
      subtitle: 'Building responsive user interfaces',
      items: [
        { name: 'Angular 18' },
        { name: 'TypeScript' },
        { name: 'JavaScript' },
        { name: 'React' },
        { name: 'HTML5' },
        { name: 'CSS3' },
        { name: 'RxJS', learning: true }
      ]
    },

    {
      icon: '🗄️',
      title: 'Databases',
      subtitle: 'Database design and data management',
      items: [
        { name: 'MySQL' },
        { name: 'PostgreSQL' },
        { name: 'SQL' },
        { name: 'JPA' },
        { name: 'Database Relationships', learning: true }
      ]
    },

    {
      icon: '🤖',
      title: 'AI & Generative AI',
      subtitle: 'Exploring AI-powered applications',
      items: [
        { name: 'Gemini API', learning: true },
        { name: 'Generative AI', learning: true },
        { name: 'Prompt Engineering', learning: true },
        { name: 'LLMs', learning: true }
      ]
    },

    {
      icon: '🧠',
      title: 'Computer Science',
      subtitle: 'Problem solving and fundamentals',
      items: [
        { name: 'Data Structures' },
        { name: 'Algorithms', learning: true },
        { name: 'DBMS' },
        { name: 'Operating Systems', learning: true }
      ]
    },

    {
      icon: '🚀',
      title: 'Tools & Deployment',
      subtitle: 'Development and cloud deployment',
      items: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'Maven' },
        { name: 'Postman' },
        { name: 'VS Code' },
        { name: 'Vercel' },
        { name: 'Render' },
        { name: 'Cloudinary' }
      ]
    }

  ];
}
