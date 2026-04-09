import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { App } from './app/app';
// @ts-ignore
import {HttpClientInMemoryWebApiModule} from "angular-in-memory-web-api";
import {InMemoryDataService} from "./app/Services/in-memory-data.service";
import {provideHttpClient} from "@angular/common/http";
import {importProvidersFrom, isDevMode} from "@angular/core";
import {CarList} from "./app/car-list/car-list";
import {provideAnimationsAsync} from '@angular/platform-browser/animations/async';
import {MatTableModule} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

//main.ts
//define the routes and specify their child routes
const routes: Routes = [
  { path: '', redirectTo: '/cars', pathMatch: 'full' }, //Default route
  { path: 'cars', component: CarList },     //eagerly loaded
  { path: 'cars/:year',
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
    importProvidersFrom(HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService, { delay: 1 })),
    provideAnimationsAsync(),// Import providers dynamically
    MatTableModule,
    MatButtonModule,
    MatIconModule, provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000'
    }),
  ],
}).catch((err) => console.error(err));

