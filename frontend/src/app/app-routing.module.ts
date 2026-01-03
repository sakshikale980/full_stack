import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './theme/layout/admin/admin.component';
import { AuthGuard } from './theme/shared/gaurds/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
      },
      {
        path: 'default',
        loadComponent: () => import('./demo/default/default.component').then((c) => c.DefaultComponent), canActivate: [AuthGuard],
      },
      { path: 'product', loadChildren: () => import('./demo/product/product/product.module').then(m => m.ProductModule) },

      { path: 'order', loadChildren: () => import('./demo/order/order/order.module').then(m => m.OrderModule) },

   
    ]
  },
  {
    path: '',
    children: [
      {
        path: 'login',
        loadComponent: () => import('./demo/pages/authentication/login/login.component')
      },
      {
        path: 'register',
        loadComponent: () => import('./demo/pages/authentication/register/register.component')
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
