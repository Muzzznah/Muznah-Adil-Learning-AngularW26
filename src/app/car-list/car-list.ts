import {Component, OnInit} from '@angular/core';
import {Car} from '../Shared/Module/car';
import {NgForOf} from '@angular/common';
import {CarListItems} from '../car-list-items/car-list-items';
import {CarService} from '../Services/car.service';
import {RouterLink} from '@angular/router';

@Component({
  imports: [
    NgForOf,
    RouterLink,
  ],
  selector: 'app-car-list',
  styleUrl: './car-list.css',
  templateUrl: './car-list.html'
})
export class CarList implements OnInit{
  displayedColumns:string[] = ['Year', 'Brand', 'Color', 'Model', 'AWD'];
  carList: Car[] = [];
  error: string | null = null;

  constructor (private carService: CarService){
    //this constructor is primarily used for dependency injection
  }

  ngOnInit(){
    //This lifecycle hook is a good place to fetch and init our data
    this.carService.getCars().subscribe({
      next: (data: Car[]) => {
        this.carList = data;
        this.error = null;
      },
      error: err => {
        this.error = "Error fetching Cars";
        console.error("Error fetching Cars", err);
      },
      complete:() => console.log("Car data fetch complete!")
    });

  }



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
