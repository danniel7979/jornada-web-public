import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth.guard';
import { Login } from './pages/auth/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { adminGuard } from './core/guards/admin-guard';
export const routes: Routes = [
  {
    path: 'register',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login,
    title: 'Iniciar sesión | Jornada Laboral'
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    title: 'Panel | Jornada Laboral'
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },
  {
    path: 'employees',
    loadComponent: () =>
      import('./pages/employees/employees').then(
        component => component.Employees
      ),
    canActivate: [authGuard, adminGuard]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];