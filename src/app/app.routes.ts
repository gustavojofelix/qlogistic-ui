import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { guestGuard } from './core/guards/guest.guard';

// Shell holds <app-top-nav> + <app-side-nav> + <router-outlet>
import { Shell } from './layout/shell/shell';

export const appRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },

  // Public (no chrome)
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login').then((m) => m.Login),
  },

  // Protected area (with chrome)
  {
    path: '',
    component: Shell, // always render top/side nav here
    canActivate: [authGuard], // protect all children
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'orders',
        // Lazy-load Orders feature (wizard at /orders)
        loadChildren: () =>
          import('@qlogistical/web-feature-orders').then(
            (m) => m.ORDERS_ROUTES
          ),
        // If ESLint complains about module boundaries, temporarily use a relative import:
        // loadChildren: () =>
        //   import('../../libs/web-feature-orders/src/lib/orders.routes').then(m => m.ORDERS_ROUTES),
      },
      { path: '**', redirectTo: 'dashboard' },
    ],
  },
];
