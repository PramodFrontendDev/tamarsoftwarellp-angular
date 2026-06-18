import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { ProductsList } from './pages/products/products-list';
import { ServiceList } from './pages/services/services-list';
import { Contact } from './pages/contact/contact';
import { Career } from './pages/career/career';
import { Industries } from './components/industries/industries';
import { IndustriesList } from './pages/industries-list/industries-list';
// import { Products } from './components/products/products';

export const routes: Routes = [
  { path: '', component: Home },
  {path: 'about', component: About},
  {path: 'products', component: ProductsList},
  {path: 'services', component: ServiceList},
  {path: 'contact', component: Contact},
  {path: 'career', component: Career},
  {path: 'industries', component: IndustriesList},
  { path: '**', redirectTo: '' }
];
