import { Component } from '@angular/core';

interface Job {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  stack: string[];
}

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrls: ['./experience.scss'],
})
export class Experience {
  readonly jobs: Job[] = [
    {
      role: 'Desarrollador Backend',
      company: 'Visorus',
      period: 'Feb 2025 – Actualidad',
      bullets: [
        'Desarrollo de módulos para ERP utilizando Grails, Python y Spring Boot.',
        'Participación en procesos de integración con sistemas financieros.',
        'Optimización de servicios backend.',
      ],
      stack: ['Grails', 'Python', 'Spring Boot', 'Java', 'Groovy'],
    },
    {
      role: 'Desarrollador Fullstack',
      company: 'Instituto Tecnológico de Oaxaca (Proyecto Escolar)',
      period: 'May 2024 – Ago 2024',
      bullets: [
        'Desarrollo del Sistema de Gestión de Archivos usando Angular y Django.',
        'Sistema con autenticación y autorización de usuarios.',
        'Premiado con medalla de plata en Infomatrix Regional y Nacional.',
      ],
      stack: ['Angular', 'Django', 'Python', 'TypeScript'],
    },
    {
      role: 'Desarrollador Web',
      company: 'Hotel Gubidxa (Prácticas Profesionales)',
      period: 'Feb 2024 – Jun 2024',
      bullets: [
        'Diseño e implementación de aplicación para gestión de credenciales.',
        'Frontend en Angular y backend en Laravel.',
        'Implementación de autenticación y autorización segura.',
      ],
      stack: ['Angular', 'Laravel', 'PHP', 'TypeScript'],
    },
  ];
}