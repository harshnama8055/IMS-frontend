// app.routes.ts
import { Routes } from '@angular/router';
import { ProductListComponent } from './products/product-list/product-list.component';
import { ProductDetailComponent } from './products/product-detail/product-detail.component';
import { ProductFormComponent } from './products/product-form/product-form.component';
import {DashboardComponent} from './dashboard/dashboard.component';
import {InvoicesComponent} from './invoices/invoices.component';
import {UsersComponent} from './users/users.component';
import {ProductsComponent} from './products/products.component'; // ✅ यह missing था

export const routes: Routes = [
  // { path: '', component: DashboardComponent },
  // { path: 'products', component: ProductListComponent },
  // { path: 'products/new', component: ProductFormComponent }, // अब import है
  // { path: 'products/:id/edit', component: ProductFormComponent },
  // { path: 'products/:id', component: ProductDetailComponent },
  // // { path: '', redirectTo: 'products', pathMatch: 'full' }

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'products', component:  ProductListComponent},
  { path: 'invoices', component: InvoicesComponent },
  { path: 'users', component: UsersComponent },
  { path: '**', redirectTo: 'dashboard' }


];
