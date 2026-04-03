import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Car } from '../Shared/Module/car';

export class InMemoryDataService implements InMemoryDbService {
  //returns an object with a students property,
  // which is an array of User objects
  createDb():{cars: Car[]} {
    /*
    Inside the method, a constant array named students is defined,
    containing several User objects. Each User object represents a
    student with properties such as id, firstName, lastName,
     department, and isAdmin. For example, one of the User objects is
     */
    const cars: Car[] = [
      {year: 2018, color: "Black", brand: "Toyota", model: "Camry", budget: 123456.28, awd: false },
      {year: 2017, color: "Red", brand: "Honda", model: "Civic", budget: 23456.18, awd: false },
      {year: 2015, color: "Blue", brand: "Ford", model: "Escape", budget: 3456.80, awd: true },
      {year: 2016, color: "Grey", brand: "BMW", model: "X3", budget: 5456.50, awd: true },
      {year: 2020, color: "Yello", brand: "Tesla", model: "Model 3", budget: 123456.60, awd: true },
      {year: 2019, color: "Orange", brand: "Hyundai", model: "Elantra", budget: 230450, awd: false }
    ];
    return { cars };
  }
}
