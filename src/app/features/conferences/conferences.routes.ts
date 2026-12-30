import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./conference-list/conference-list').then((m) => m.ConferenceList),
  },
  {
    path: 'add',
    loadComponent: () =>
      import('./confform/confform').then((m) => m.Confform),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./conf-details/conf-details').then((m) => m.ConfDetails),
  },
];
