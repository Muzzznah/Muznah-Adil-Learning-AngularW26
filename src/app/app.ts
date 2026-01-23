import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Car} from './Shared/Module/car';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    NgForOf
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title= 'CAR Adoption';




  //Can declare values either way
  carList: Car[] = //any[] would have worked as well
    [
      {number: 1, brand: "dodge", year: 2014, model: "charger", awd: true},
      {number: 2, brand: "dodge", year: 2014, model: "charger", awd: true},
      {number: 3, brand: "dodge", year: 2014, model: "charger", awd: true},
      {number: 4, brand: "dodge", year: 2014, model: "charger", awd: true},
      {number: 5, brand: "dodge", year: 2014, model: "charger", awd: true},
      {number: 6, brand: "dodge", year: 2014, model: "charger", awd: true},
    ]

  //Function that gets called from our onclick. Takes in an
  //argument ofa variable called user, which is type Cat and returns void
  toggleAwdStatus(car: Car): void {
    car.awd = !car.awd;
  }

}
