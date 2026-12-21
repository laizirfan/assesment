import { Routes } from '@angular/router';

// Application routes using lazy loading so each page loads only when visited.
export const routes: Routes = [
  {
    path: '',
    title: 'Home | AzureBay Hotel',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent)
  },
  {
    path: 'rooms',
    title: 'Rooms & Suites | AzureBay Hotel',
    loadComponent: () =>
      import('./pages/rooms/rooms.component').then((m) => m.RoomsComponent)
  },
  {
    // Redirect /services to /rooms so both route names work smoothly.
    path: 'services',
    redirectTo: 'rooms',
    pathMatch: 'full'
  },
  {
    path: 'about',
    title: 'About & Contact | AzureBay Hotel',
    loadComponent: () =>
      import('./pages/about/about.component').then((m) => m.AboutComponent)
  },
  {
    // Any unknown URL redirects safely back to the Home page.
    path: '**',
    redirectTo: ''
  }
];
