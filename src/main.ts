import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { App } from './app/app';
import {HttpClientInMemoryWebApiModule} from "angular-in-memory-web-api";
import {InMemoryDataService} from "./app/Services/in-memory-data.service";
import {provideHttpClient} from "@angular/common/http";
import {importProvidersFrom} from "@angular/core";
import {CarList} from "./app/car-list/car-list";

//main.ts
//define the routes and specify their child routes
const routes: Routes = [
  { path: '', redirectTo: '/cars', pathMatch: 'full' }, //Default route
  { path: 'cars', component: CarList },     //eagerly loaded
  { path: 'students/:id',
    loadComponent: () =>
      import('./app/car-list-items/car-list-items').then(m => m.CarListItems) }, //Lazy Loaded
  { path: 'modify-car',
    loadComponent: () =>
      import('./app/modify-car/modify-car').then(m => m.ModifyCar) },
  { path: '**',
    loadComponent: () =>
      import('./app/page-not-found/page-not-found').then(m => m.PageNotFound) },
];
bootstrapApplication(App, {
  providers: [
    provideHttpClient(), // Ensure that HTTP interceptors are properly configured
    provideRouter(routes),
    importProvidersFrom(HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService, { delay: 1 })) // Import providers dynamically
  ],
}).catch((err) => console.error(err));
