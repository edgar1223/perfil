import { Component } from '@angular/core';

interface Stat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class Home {
  readonly name = 'Edgar David Jiménez Jijón';
  readonly shortName = 'Edgar Jiménez';
  readonly title = 'Ingeniero en Sistemas Computacionales';
  readonly role = 'Desarrollador Backend';

  readonly description =
    'Diseño y construyo APIs REST, microservicios y sistemas empresariales con Java, ' +
    'Spring Boot y Django: seguros, escalables y listos para producción. También desarrollo ' +
    'interfaces con Angular para entregar soluciones completas.';

  readonly apiStack = ['Java', 'Spring Boot', 'Django'];
  readonly apiData = ['PostgreSQL', 'Redis'];
  readonly experienceYears = 3;
  readonly projects = 10;
  
  // Actualizado a 2024 según tu CV
  readonly awards = [
    'Medalla de Plata - Infomatrix Regional Oaxaca 2024',
    'Medalla de Plata - Infomatrix Nacional 2024',
  ];
  
  readonly location = 'Oaxaca de Juárez, México';

  readonly stats: Stat[] = [
    { value: '3+', label: 'años de experiencia' },
    { value: '10+', label: 'proyectos entregados' },
    { value: '2', label: 'medallas de plata' },
  ];

  readonly cvUrl = '/CV_Edgar Jimenez Jijon.pdf'; // Asegúrate de que este sea el nombre exacto de tu archivo en la carpeta public
  readonly cvFileName = 'CV_Edgar_Jimenez_Jijon.pdf';
  readonly githubUrl = 'https://github.com/edgar1223';
  readonly linkedinUrl = 'https://www.linkedin.com/in/edgar-david-jim%C3%A9nez-jij%C3%B3n-4290a71b9/';
  readonly email = 'dgr36877@gmail.com';
  readonly phone = '+52 (951) 453 6178';

  onContact(event: Event): void {
    event.preventDefault();
    const el = document.getElementById('contact');
    if (!el) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  onAvatarError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    img.parentElement?.classList.add('avatar-fallback');
  }
  downloadCV(): void {
  // Ruta del archivo en la carpeta public
  const fileUrl = '/CV_Edgar Jimenez Jijon.pdf';
  const fileName = 'CV_Edgar_Jimenez_Jijon.pdf';

  // Crear un enlace temporal
  const link = document.createElement('a');
  link.href = fileUrl;
  link.download = fileName; // Fuerza la descarga con este nombre
  
  // Añadirlo al DOM, hacer clic y removerlo
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
}