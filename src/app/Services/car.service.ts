import { Injectable } from '@angular/core';
import {carList} from '../Shared/mockCar.data';
import { Observable, of } from 'rxjs';
import { Car } from "../Shared/Module/car";

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private cars: Car[] = carList;//Local copy of student data for CRUD Operations
  constructor() { }
  //Returns all students
  getCars(): Observable<Car[]>{
    return of(carList); //Return and observable that emits mock student data
  }
  //Adding basic CRUD methods
  //Create: Add USer
  addCar(newCar:Car) : Observable<Car[]>{
    this.cars.push(newCar)
    return of(this.cars);
  }

  //Update an Existing user
  updateCar(updatedCar: Car): Observable<Car[]> {
    const index = this.cars.findIndex(car => car.color === updatedCar.color);
    if (index !== -1) {
      this.cars[index] = updatedCar;
    }
    return of(this.cars);
  }
  //Delete: Remove a user by ID
  deleteCar(carYear: number): Observable<Car[]> {
    this.cars = this.cars.filter(car => car.year !== carYear);
    return of(this.cars);
  }
  getCarByYear(carYear: number): Observable<Car | undefined> {
    const car = this.cars.find(car => car.year === carYear);
    return of(car);
  }
  generateNewYear(): number {
    return this.cars.length > 0 ? Math.max(...this.cars.map(car => car.year)) + 1 : 1;
  }
}
