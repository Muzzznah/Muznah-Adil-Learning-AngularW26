import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { App } from './app/app';
import {CarList} from './app/car-list/car-list';
import {CarListItems} from './app/car-list-items/car-list-items';
import {ModifyCar} from './app/modify-car/modify-car';
import {PageNotFound} from './app/page-not-found/page-not-found';
import {provideHttpClient} from '@angular/common/http';
import {importProvidersFrom} from '@angular/core';
import {HttpClientInMemoryWebApiModule} from 'angular-in-memory-web-api';
import {InMemoryDataService} from './app/Services/in-memory-data.service';

const routes: Routes = [
  { path: '', redirectTo: '/cars', pathMatch: 'full' },
  { path: 'cars', component: CarList },
  { path: 'cars/:year', component: CarListItems },
  { path: 'modify-car', component: ModifyCar },
  { path: '**', component: PageNotFound }
];
bootstrapApplication(App, {
  providers: [
    provideHttpClient(), // Ensure that HTTP interceptors are properly configured
    provideRouter(routes),
    importProvidersFrom(HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService, { delay: 1000 })) // Import providers dynamically
  ],
}).catch((err) => console.error(err));
