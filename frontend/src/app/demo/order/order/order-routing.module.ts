import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderListComponent } from '../order-list/order-list.component';
import { AddOrderComponent } from '../add-order/add-order.component';

const routes: Routes = [
   { path: '', component: OrderListComponent },
    { path: 'add', component: AddOrderComponent},
    { path: 'edit', component: AddOrderComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule { }
