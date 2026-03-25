import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then(m => m.RegisterComponent)
  },
  {
    path: '',
    loadComponent: () => import('./layouts/user-layout/user-layout').then(m => m.UserLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent)
      },
      {
        path: 'loyalty',
        loadComponent: () => import('./pages/loyalty/loyalty').then(m => m.LoyaltyComponent)
      },
      {
        path: 'my-account',
        loadComponent: () => import('./pages/my-account/my-account').then(m => m.MyAccountComponent)
      }
    ]
  },
  { path: '**', redirectTo: '/login' }
];
