import {Component, OnInit} from '@angular/core';
import {Car} from '../Shared/Module/car';
import {NgForOf} from '@angular/common';
import {CarListItems} from '../car-list-items/car-list-items';

@Component({
  imports: [
    NgForOf,
    CarListItems,
  ],
  selector: 'app-car-list',
  styleUrl: './car-list.css',
  templateUrl: './car-list.html'
})
export class CarList implements OnInit {
    ngOnInit(): void {
        throw new Error("Method not implemented.");
    }


  title= 'CAR Adoption';

  //Can declare values either way
  carList: Car[] = //any[] would have worked as well
    [
      { color: "black", brand: "Toyota", year: 2018, model: "Camry", awd: false },
      { color: "red", brand: "Honda", year: 2017, model: "Civic", awd: false },
      { color: "blue", brand: "Ford", year: 2015, model: "Escape", awd: true },
      { color: "grey", brand: "BMW", year: 2016, model: "X3", awd: true },
      { color: "yello", brand: "Tesla", year: 2020, model: "Model 3", awd: true },
      { color: "orange", brand: "Hyundai", year: 2019, model: "Elantra", awd: false }
    ]

  selectedCar?: Car;
  selectCar(car: Car) {
    this.selectedCar = car;
  }


  //Function that gets called from our onclick. Takes in an
  //argument ofa variable called user, which is type Cat and returns void
  toggleAwdStatus(car: Car): void {
    car.awd = !car.awd;
  }

}
