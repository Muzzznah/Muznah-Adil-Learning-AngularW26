import { Component, signal } from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {Car} from './Shared/Module/car';
import {NgForOf} from '@angular/common';
import {CarList} from './car-list/car-list';

@Component({
  selector: 'app-root',
  imports: [
    NgForOf,
    CarList,
    RouterLink,
    RouterLinkActive,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title= 'CAR Adoption';


}
