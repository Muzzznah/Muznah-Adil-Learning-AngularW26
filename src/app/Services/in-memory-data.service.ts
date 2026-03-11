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
      { color: "black", brand: "Toyota", year: 2018, model: "Camry", awd: false },
      { color: "red", brand: "Honda", year: 2017, model: "Civic", awd: false },
      { color: "blue", brand: "Ford", year: 2015, model: "Escape", awd: true },
      { color: "grey", brand: "BMW", year: 2016, model: "X3", awd: true },
      { color: "yello", brand: "Tesla", year: 2020, model: "Model 3", awd: true },
      { color: "orange", brand: "Hyundai", year: 2019, model: "Elantra", awd: false }
    ];
    return { cars };
  }
}
