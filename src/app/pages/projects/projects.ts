import { Component } from '@angular/core';

interface Award {
  title: string;
  event: string;
}

interface FeaturedProject {
  title: string;
  description: string;
  stack: string[];
  awards: Award[];
  codeUrl?: string;
  demoUrl?: string;
}

interface Project {
  title: string;
  description: string;
  stack: string[];
  company?: string;
  codeUrl?: string;
  demoUrl?: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss'],
})
export class Projects {
  readonly featured: FeaturedProject = {
    title: 'Sistema de Gestión de Archivos',
    description:
      'Plataforma segura para almacenar, organizar y compartir documentos con control de acceso por roles, versionado y búsqueda. Backend robusto con API REST y base de datos relacional.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Angular', 'Docker'],
    awards: [
      { title: 'Medalla de Plata', event: 'Infomatrix Regional Oaxaca 2024' },
      { title: 'Medalla de Plata', event: 'Infomatrix Nacional 2024' },
    ],
    codeUrl: 'https://github.com/edgar1223',
  };

  readonly professional: Project[] = [
    {
      title: 'ERP - Módulos Financieros',
      description:
        'Desarrollo de módulos para ERP con Grails y Spring Boot, integrando sistemas financieros y optimizando servicios backend.',
      stack: ['Grails', 'Spring Boot', 'Python', 'PostgreSQL'],
      company: 'Visorus',
    },
    {
      title: 'Sistema de Credenciales',
      description:
        'Aplicación web para la gestión de credenciales del personal, con frontend en Angular y backend en Laravel.',
      stack: ['Angular', 'Laravel', 'MySQL'],
      company: 'Hotel Gubidxa',
    },
  ];

  readonly personal: Project[] = [
    {
      title: 'Punto de Venta (POS)',
      description:
        'Sistema en Java para gestión de inventario, clientes, ventas, artículos, deudas y caja. Control total del negocio.',
      stack: ['Java', 'Spring Boot', 'PostgreSQL'],
      codeUrl: 'https://github.com/edgar1223',
    },
    {
      title: 'Sistema de Finanzas Personales',
      description:
        'Herramienta para registrar ingresos, controlar gastos, establecer metas de ahorro y calcular presupuesto disponible.',
      stack: ['Java', 'Spring Boot', 'Angular'],
      codeUrl: 'https://github.com/edgar1223',
    },
    {
      title: 'Foro Web',
      description:
        'Plataforma de discusión con creación de hilos, respuestas y sistema de usuarios.',
      stack: ['Angular', 'Django', 'Python'],
      codeUrl: 'https://github.com/edgar1223',
    },
    {
      title: 'Sistema de Nube Básica',
      description:
        'Servicio en Python para gestionar almacenamiento en la nube, subida y descarga de archivos.',
      stack: ['Python', 'Flask', 'AWS S3'],
      codeUrl: 'https://github.com/edgar1223',
    },
  ];
}