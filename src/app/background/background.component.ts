import { Component, ElementRef, NgZone, OnDestroy, OnInit, ViewChild } from '@angular/core';

interface Dot { x: number; y: number; vx: number; vy: number; }

@Component({
  selector: 'app-background',
  templateUrl: './background.component.html',
  styleUrls: ['./background.component.css']
})
export class BackgroundComponent implements OnInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('glow', { static: true }) glowRef!: ElementRef<HTMLDivElement>;

  private ctx!: CanvasRenderingContext2D;
  private dots: Dot[] = [];
  private w = 0;
  private h = 0;
  private raf = 0;
  private reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(private zone: NgZone) {}

  ngOnInit() {
    this.ctx = this.canvasRef.nativeElement.getContext('2d')!;
    this.resize();
    this.zone.runOutsideAngular(() => {
      window.addEventListener('resize', this.resize);
      window.addEventListener('mousemove', this.onMove);
      if (this.reduceMotion) { this.draw(); } else { this.loop(); }
    });
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
    window.removeEventListener('mousemove', this.onMove);
  }

  private resize = () => {
    const dpr = window.devicePixelRatio || 1;
    const canvas = this.canvasRef.nativeElement;
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    canvas.width = this.w * dpr;
    canvas.height = this.h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(70, Math.floor((this.w * this.h) / 22000));
    this.dots = Array.from({ length: count }, () => ({
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35
    }));
  };

  private onMove = (e: MouseEvent) => {
    this.glowRef.nativeElement.style.transform =
      `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
  };

  private loop = () => {
    this.draw();
    this.raf = requestAnimationFrame(this.loop);
  };

  private draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    for (const d of this.dots) {
      if (!this.reduceMotion) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > this.w) d.vx *= -1;
        if (d.y < 0 || d.y > this.h) d.vy *= -1;
      }
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(207, 163, 214, 0.55)';
      ctx.fill();
    }

    for (let i = 0; i < this.dots.length; i++) {
      for (let j = i + 1; j < this.dots.length; j++) {
        const dx = this.dots[i].x - this.dots[j].x;
        const dy = this.dots[i].y - this.dots[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(this.dots[i].x, this.dots[i].y);
          ctx.lineTo(this.dots[j].x, this.dots[j].y);
          ctx.strokeStyle = `rgba(207, 163, 214, ${0.16 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }
}