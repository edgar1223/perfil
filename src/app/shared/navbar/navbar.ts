import {
  Component,
  DestroyRef,
  HostListener,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';

interface MenuItem {
  label: string;
  link: string;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
  imports: [NzDrawerModule],
})
export class Navbar {
  private readonly destroyRef = inject(DestroyRef);

  readonly isVisible = signal(false);
  readonly scrolled = signal(false);
  readonly progress = signal(0);
  readonly activeSection = signal('home');

  readonly menuItems: MenuItem[] = [
    { label: 'Sobre mí', link: 'about' },
    { label: 'Stack', link: 'skills' },
    { label: 'Experiencia', link: 'experience' },
    { label: 'Proyectos', link: 'projects' },
    { label: 'Educación', link: 'education' },
    { label: 'Contacto', link: 'contact' },
  ];

  constructor() {
    afterNextRender(() => {
      this.updateScrollState();
      this.observeSections();
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.updateScrollState();
  }

  onNavigate(event: Event, section: string): void {
    event.preventDefault();

    const wasOpen = this.isVisible();
    this.isVisible.set(false);

    setTimeout(() => this.scrollTo(section), wasOpen ? 300 : 0);
  }

  private scrollTo(section: string): void {
    const element = document.getElementById(section);
    if (!element) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  private updateScrollState(): void {
    const { scrollY, innerHeight } = window;
    const { scrollHeight } = document.documentElement;
    const maxScroll = scrollHeight - innerHeight;

    this.scrolled.set(scrollY > 8);
    this.progress.set(maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0);

    if (maxScroll > 0 && scrollY >= maxScroll - 4) {
      const last = [...this.menuItems]
        .reverse()
        .find((item) => document.getElementById(item.link));
      if (last) this.activeSection.set(last.link);
    }
  }

  private observeSections(): void {
    const sections = this.menuItems
      .map((item) => document.getElementById(item.link))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}