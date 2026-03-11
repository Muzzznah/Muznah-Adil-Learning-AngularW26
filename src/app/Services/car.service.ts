import { Injectable } from '@angular/core';
import {carList} from '../Shared/mockCar.data';
import {catchError, Observable, of, throwError} from 'rxjs';
import { Car } from "../Shared/Module/car";
import {HttpClient, HttpErrorResponse} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private apiUrl = 'api/cars';
  private cars: Car[] = carList;//Local copy of student data for CRUD Operations
  constructor(private http: HttpClient) { }
  //Returns all students
  getCars(): Observable<Car[]>{
    return this.http.get<Car[]>(this.apiUrl).pipe(catchError(this.handleError)); //Return and observable that emits mock student data
  }
  //Adding basic CRUD methods
  //Create: Add USer
  addCar(newCar:Car) : Observable<Car>{
    newCar.year = this.generateNewYear();
    return this.http.post<Car>(this.apiUrl, newCar).pipe(catchError(this.handleError));
  }

  //Update an Existing user
  updateCar(updatedCar: Car): Observable<Car> {
    const url = `${this.apiUrl}/${updatedCar.year}`;
    return this.http.put<Car>(url, updatedCar).pipe(catchError(this.handleError));
  }

  //Delete: Remove a user by ID
  deleteCar(carYear: number): Observable<{}> {
    const url = `${this.apiUrl}/${carYear}`;
    return this.http.delete(url).pipe(catchError(this.handleError));
  }
  getCarByYear(carYear: number): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/${carYear}`).pipe(catchError(this.handleError));
  }
  generateNewYear(): number {
    return this.cars.length > 0 ? Math.max(...this.cars.map(car => car.year)) + 1 : 1;
  }

  private handleError(error: HttpErrorResponse) {
    console.error('API error:', error);
    return throwError(() => new Error('Server error, please try again.'));
  }
}

