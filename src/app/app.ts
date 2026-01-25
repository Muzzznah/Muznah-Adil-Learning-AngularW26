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
      { number: 1, brand: "Toyota", year: 2018, model: "Camry", awd: false },
      { number: 2, brand: "Honda", year: 2017, model: "Civic", awd: false },
      { number: 3, brand: "Ford", year: 2015, model: "Escape", awd: true },
      { number: 4, brand: "BMW", year: 2016, model: "X3", awd: true },
      { number: 5, brand: "Tesla", year: 2020, model: "Model 3", awd: true },
      { number: 6, brand: "Hyundai", year: 2019, model: "Elantra", awd: false }
    ]


  //Function that gets called from our onclick. Takes in an
  //argument ofa variable called user, which is type Cat and returns void
  toggleAwdStatus(car: Car): void {
    car.awd = !car.awd;
  }

}
