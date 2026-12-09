import { Component } from '@angular/core';

import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';

import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Skills } from './pages/skills/skills';
import { Experience } from './pages/experience/experience';
import { Projects } from './pages/projects/projects';
import { Education } from './pages/education/education';
import { Contact } from './pages/contact/contact';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Footer,
    Home,
    About,
    Skills,
    Experience,
    Projects,
    Education,
    Contact,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}