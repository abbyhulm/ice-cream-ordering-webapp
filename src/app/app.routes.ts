import { Routes } from '@angular/router';

import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Home } from './components/home/home';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { ManageMenu } from './components/manage-menu/manage-menu';
import { ManageOrders } from './components/manage-orders/manage-orders';
import { Menu } from './components/menu/menu';
import { Checkout } from './components/checkout/checkout';
import { About } from './components/about/about';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { Customization } from './components/customization/customization';
import { CartComponent } from './components/cart/cart';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'home', component: Home },
  { path: 'menu', component: Menu },
  { path: 'customize', component: Customization },
  { path: 'cart', component: CartComponent },
  { path: 'admin', component: AdminDashboard },
  { path: 'admin/menu', component: ManageMenu },
  { path: 'admin/orders', component: ManageOrders },
  { path: 'checkout', component: Checkout },
  { path: 'about', component: About },
  { path: 'order-status', component: OrderConfirmation },
  { path: 'schedule-pickup', component: Checkout },
  { path: 'order-confirmation/:id', component: OrderConfirmation },
  { path: '**', redirectTo: 'home' },
];