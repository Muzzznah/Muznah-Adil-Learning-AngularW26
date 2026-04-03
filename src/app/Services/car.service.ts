import { Injectable } from '@angular/core';
import {carList} from '../Shared/mockCar.data';
import {catchError, Observable, of, throwError} from 'rxjs';
import { Car } from "../Shared/Module/car";
import {HttpClient, HttpErrorResponse} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})

export class CarService {
  private apiUrl = 'api/cars'; //url to web api
  private cars: Car[] = carList; //Local copy of cat data for CRUD Operations
  constructor(private http: HttpClient) { }//DI http

  getCars(): Observable<Car[]> {
    return this.http.get<Car[]>(this.apiUrl).pipe(catchError(this.handleError));
  }

  getCarByYear(year: number): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/${year}`).pipe(catchError(this.handleError));
  }

  addCar(car: Car) : Observable<Car>{
    car.year = this.generateNewYear();
    return this.http.post<Car>(this.apiUrl, car).pipe(catchError(this.handleError));
  }

  updateCar(car: Car): Observable<Car | undefined> {
    const url = `${this.apiUrl}/${car.year}`;
    return this.http.put<Car>(url, car).pipe(catchError(this.handleError));
  }


//   deleteStudent(id: number): Observable<{}> {
//     const url = `${this.apiUrl}/${year}`;
//     return this.http.delete(url).pipe(catchError(this.handleError));
//   }
  deleteCar(year: number): Observable<{}> {
    const url = `${this.apiUrl}/${year}`;
    return this.http.delete(url).pipe(catchError(this.handleError));
  }

  generateNewYear(): number {
    return this.cars.length > 0 ? Math.max(...this.cars.map(car => car.year)) + 1 : 1;
  }
    private handleError(error: HttpErrorResponse) {
    console.error('API error:', error);
    return throwError(() => new Error('Server error, please try again.'));
  }
}
