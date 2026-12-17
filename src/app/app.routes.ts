import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Dashboard — Luc-Xavier Foning',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'about',
    title: 'About & Credentials — Luc-Xavier Foning',
    loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'experience',
    title: 'Experience & Case Studies — Luc-Xavier Foning',
    loadComponent: () =>
      import('./pages/experience/experience.component').then((m) => m.ExperienceComponent),
  },
  {
    path: 'projects',
    title: 'Projects — Luc-Xavier Foning',
    loadComponent: () =>
      import('./pages/projects/projects.component').then((m) => m.ProjectsComponent),
  },
  {
    path: 'stack',
    title: 'Tech Stack — Luc-Xavier Foning',
    loadComponent: () => import('./pages/stack/stack.component').then((m) => m.StackComponent),
  },
  {
    path: 'contact',
    title: 'Contact — Luc-Xavier Foning',
    loadComponent: () =>
      import('./pages/contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
