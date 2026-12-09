import { Component } from '@angular/core';

interface Fact {
  label: string;
  value: string;
}

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrls: ['./about.scss'],
})
export class About {
  readonly facts: Fact[] = [
    { label: 'Rol', value: 'Desarrollador Backend' },
    { label: 'Formación', value: 'Ing. en Sistemas Computacionales' },
    { label: 'Especialidad', value: 'Java · Spring Boot · Django' },
    { label: 'Ubicación', value: 'Oaxaca de Juárez, México' },
    { label: 'Disponibilidad', value: 'Abierto a nuevas oportunidades' },
  ];
}