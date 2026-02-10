import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { App } from './app/app';
import {CarList} from './app/car-list/car-list';
import {CarListItems} from './app/car-list-items/car-list-items';

const routes: Routes = [
  {path:'', redirectTo: '/cars', pathMatch: 'full'}, //default route
  { path: 'cars', component: CarList },
  { path: 'cars/:year', component: CarListItems },
];
bootstrapApplication(App, {
  providers: [provideRouter(routes)]
}).then(r => console.log('Bootstrap successful'));
