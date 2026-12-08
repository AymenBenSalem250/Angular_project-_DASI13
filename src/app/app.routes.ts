import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { NotFound } from './core/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  {
    path: 'conferences',
    loadChildren: () =>
      import('./features/conferences/conferences.routes').then((m) => m.routes),
  },
  { path: '**', component: NotFound },
];
