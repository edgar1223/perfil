import { Component } from '@angular/core';

interface Skill {
  name: string;
  imageUrl: string;
  yearsOfExperience: number;
  category: string;
  description: string;
}

interface SkillGroup {
  title: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrls: ['./skills.scss'],
})
export class Skills {
  readonly allSkills: Skill[] = [
    { name: 'Java', imageUrl: '/java.jpg', yearsOfExperience: 3, category: 'Backend', description: 'Aplicaciones empresariales' },
    { name: 'Spring Boot', imageUrl: '/spring.png', yearsOfExperience: 2.5, category: 'Backend', description: 'Microservicios y APIs REST' },
    { name: 'Python', imageUrl: '/Python.webp', yearsOfExperience: 2, category: 'Backend', description: 'Automatización y backend' },
    { name: 'Django', imageUrl: '/django.png', yearsOfExperience: 2, category: 'Backend', description: 'Desarrollo web rápido' },
    { name: 'Angular', imageUrl: '/angular.jpg', yearsOfExperience: 3, category: 'Frontend', description: 'SPAs y aplicaciones empresariales' },
    { name: 'Ionic', imageUrl: '/ionic.png', yearsOfExperience: 1.5, category: 'Mobile', description: 'Apps híbridas' },
    { name: 'TypeScript', imageUrl: '/ts.png', yearsOfExperience: 2.5, category: 'Frontend', description: 'Tipado estático en JS' },
    { name: 'PostgreSQL', imageUrl: '/postgres.png', yearsOfExperience: 2.5, category: 'Database', description: 'Bases de datos relacionales' },
    { name: 'Redis', imageUrl: '/redis.png', yearsOfExperience: 1, category: 'Database', description: 'Caché y mensajería' },
    { name: 'Docker', imageUrl: '/docker.png', yearsOfExperience: 1.5, category: 'DevOps', description: 'Contenedores y despliegue' },
    { name: 'AWS', imageUrl: '/aws.png', yearsOfExperience: 1, category: 'Cloud', description: 'Servicios en la nube' },
    { name: 'Git', imageUrl: '/git.png', yearsOfExperience: 3, category: 'Tools', description: 'Control de versiones' },
  ];

  private readonly maxYears = Math.max(...this.allSkills.map((s) => s.yearsOfExperience));

  readonly core = this.pick('Backend');

  readonly groups: SkillGroup[] = [
    { title: 'Bases de datos', skills: this.pick('Database') },
    { title: 'DevOps y herramientas', skills: this.pick('DevOps', 'Cloud', 'Tools') },
    { title: 'Frontend y móvil', skills: this.pick('Frontend', 'Mobile') },
  ];

  private pick(...categories: string[]): Skill[] {
    return categories.flatMap((category) =>
      this.allSkills.filter((skill) => skill.category === category),
    );
  }

  formatYears(years: number): string {
    return `${years} ${years === 1 ? 'año' : 'años'}`;
  }

  percent(years: number): number {
    // Mantenemos el 3 como máximo para que Java y Git lleguen al 100% (se ve bien en el diseño)
    return Math.min((years / this.maxYears) * 100, 100);
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://cdn-icons-png.flaticon.com/512/2920/2920277.png'; // Fallback genérico
  }
}