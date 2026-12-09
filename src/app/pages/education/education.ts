import { Component } from '@angular/core';

interface EducationItem {
  title: string;
  detail: string;
  icon: 'school' | 'medal' | 'certificate' | 'language';
}

@Component({
  selector: 'app-education',
  templateUrl: './education.html',
  styleUrls: ['./education.scss'],
})
export class Education {
  readonly items: EducationItem[] = [
    {
      title: 'Ingeniería en Sistemas Computacionales',
      detail: 'Instituto Tecnológico de Oaxaca · En curso',
      icon: 'school',
    },
    {
      title: 'Infomatrix 2024: dos medallas de plata',
      detail: 'Fase regional Oaxaca y fase nacional',
      icon: 'medal',
    },
    {
      title: 'Udemy: Java Avanzado y Machine Learning',
      detail: 'Aplicaciones Empresariales y Data Science con Python · 2024',
      icon: 'certificate',
    },
    {
      title: 'Idiomas',
      detail: 'Español nativo · Inglés técnico intermedio',
      icon: 'language',
    },
  ];
}