import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { App } from './app/app';
import {CarList} from './app/car-list/car-list';
import {CarListItems} from './app/car-list-items/car-list-items';
import {ModifyCar} from './app/modify-car/modify-car';
import {PageNotFound} from './app/page-not-found/page-not-found';

const routes: Routes = [
  {path: '', redirectTo: '/cars', pathMatch: 'full'},
  {path: 'cars', component: CarList},
  {path: 'cars/:year', component: CarListItems},
  {path: 'modify-car', component: ModifyCar},
  {path: '**', component:PageNotFound}//Wildcard route for a 404 page
]

bootstrapApplication(App, {
  providers: [provideRouter(routes)]
}).then(r => console.log('Bootstrap successful'));
