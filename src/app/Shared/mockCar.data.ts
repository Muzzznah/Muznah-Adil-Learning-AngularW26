import {Car} from './Module/car';

export const carList: Car[] = //any[] would have worked as well
  [
    { color: "black", brand: "Toyota", year: 2018, model: "Camry", awd: false },
    { color: "red", brand: "Honda", year: 2017, model: "Civic", awd: false },
    { color: "blue", brand: "Ford", year: 2015, model: "Escape", awd: true },
    { color: "grey", brand: "BMW", year: 2016, model: "X3", awd: true },
    { color: "yello", brand: "Tesla", year: 2020, model: "Model 3", awd: true },
    { color: "orange", brand: "Hyundai", year: 2019, model: "Elantra", awd: false }
  ]
