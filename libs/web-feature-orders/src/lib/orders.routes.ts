// libs/web-feature-orders/src/lib/orders.routes.ts
import { Routes } from '@angular/router';
import { OrdersShell } from './orders-shell/orders-shell';
import { OrdersList } from './orders-list/orders-list';
import { OrderForm } from './order-form/order-form';
import { OrderDetail } from './order-detail/order-detail';
import { OrderWizard } from './order-wizard/order-wizard';

export const ORDERS_ROUTES: Routes = [
  {
    path: '',
    component: OrderWizard, // contains the feature header + <router-outlet>
  },
  {
    path: 'tracking',
    loadComponent: () =>
      import('./tracking/tracking-shell/tracking-shell').then(
        (m) => m.TrackingShell
      ),
  },
];
