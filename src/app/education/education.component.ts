import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  QueryList,
  ViewChildren
} from '@angular/core';

interface Cert {
  title: string;
  date: string;
  image?: string; // e.g. 'assets/certs/gen-ai.jpg'
  verifyUrl?: string; // optional "Verify" link
}

interface Skill {
  name: string;
  learning?: boolean;
}

interface Education {
  period: string;
  title: string;
  institute: string;
  current?: boolean;
  badge?: string; // e.g. 'Training program'

  cgpa?: string; // big CGPA number
  year?: { current: number; total: number }; // segmented year progress
  score?: string; // simple score for Intermediate / SSC

  achievements?: Cert[];
  achievementNote?: string;

  skills?: Skill[];

  certs?: Cert[];
  certNote?: string;
}

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('itemEl') itemEls!: QueryList<ElementRef<HTMLElement>>;

  /** selected certificate for the lightbox */
  selected: Cert | null = null;

  items: Education[] = [
    {
      period: '2024 to 2028',
      title: 'B.Tech CSE (AI and ML)',
      institute: 'Godavari Global University, Rajamahendravaram, Andhra Pradesh',
      current: true,
      cgpa: '9.22',
      year: { current: 3, total: 4 },
      achievements: [
        {
          title: "GGU Hack Fest'26, 24-hour national level hackathon",
          date: 'Feb 2026',
          image: 'assets/ggu-hackfest.jpg'
        }
      ],
      achievementNote: 'Participation certificate, GGU School of Computing.'
    },
    {
      period: 'Jan 2026 to March 2026',
      title: 'Internshala Trainings',
      institute: 'Full stack Web Development Course',
      badge: 'Full Stack Web Development Training program',
      skills: [
        { name: 'HTML' },
        { name: 'CSS' },
        { name: 'Bootstrap' },
        { name: 'Flexbox' },
        { name: 'JavaScript' },
        { name: 'React' },
        { name: 'Tailwind CSS' },
        { name: 'Python' },
        { name: 'DBMS' },
        { name: 'Php' },
        { name: 'Node.js', learning: true },
        { name: 'Express.js', learning: true },
        { name: 'MongoDB', learning: true }
      ],
      certNote: 'Earned by passing internshala exams. Click to enlarge, use Verify to check each one.',
      certs: [
        { title: 'Full stack Web Development Course', date: 'Feb 2026', image: 'assets/fullstack.png' },
        { title: 'inInternship & Job Preparation Training – Internshala', date: 'Mar 2026', image: 'assets/Training.jpeg' }
      ]
    },
    {
      period: '2022 to 2024',
      title: 'Intermediate (MPC)',
      institute: 'Government Junior College, Rajamahendravaram',
      score: 'Percentage: 86.5%'
    },
    {
      period: 'Up to 2022',
      title: 'SSC (10th)',
      institute: 'Master Minds High School, Kadiyam',
      score: 'Percentage: 89%'
    }
  ];

  /** shown[i] = true once item i has been reached by the line */
  shown: boolean[] = this.items.map(() => false);

  private observer?: IntersectionObserver;

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void {
    const reduceMotion =
      typeof matchMedia !== 'undefined' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      this.shown = this.items.map(() => true);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target as HTMLElement;
          const index = Number(el.dataset['index']);

          // if item N is reached, all items above it are reached too
          this.zone.run(() => {
            this.shown = this.shown.map((v, k) => v || k <= index);
          });

          this.observer?.unobserve(el);
        });
      },
      { threshold: 0, rootMargin: '0px 0px -15% 0px' }
    );

    this.itemEls.forEach((ref) => this.observer!.observe(ref.nativeElement));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  /** [0,1,2,3] for the segmented year bar */
  segs(total: number): number[] {
    return Array.from({ length: total }, (_, k) => k);
  }

  open(cert: Cert): void {
    if (cert.image) {
      this.selected = cert;
    }
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.selected = null;
  }
}
