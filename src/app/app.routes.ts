import { Routes } from '@angular/router';
import { HomePageContentComponent } from './components/home-page-content/home-page-content.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { LoginComponent } from './components/login/login.component';   // <--- ADD THIS
import { SignupComponent } from './components/signup/signup.component'; // <--- ADD THIS
import { CartComponent } from './components/cart/cart.component';


export const routes: Routes = [
  { path: '', component: HomePageContentComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'login', component: LoginComponent },     // <--- ADD THIS ROUTE
  { path: 'signup', component: SignupComponent },   // <--- ADD THIS ROUTE
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: '' } // Catch-all for undefined routes
];