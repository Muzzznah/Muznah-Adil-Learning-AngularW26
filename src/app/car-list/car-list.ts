import {Component, OnInit} from '@angular/core';
import {Car} from '../Shared/Module/car';
import {CurrencyPipe, NgFor, NgIf, UpperCasePipe} from "@angular/common";
import {CarListItems} from '../car-list-items/car-list-items';
import {CarService} from '../Services/car.service';
import {RouterLink} from "@angular/router";
import {BrandColorPipe} from '../pipes/brand-color-pipe';
import {HoverHighlight} from '../directives/hover-highlight';
import {ShowDetailsOnHoverDirective} from '../directives/show-details-on-hover';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    NgFor,
    CarListItems,
    RouterLink,
    NgIf,
    CurrencyPipe,
    UpperCasePipe,
    BrandColorPipe,
    HoverHighlight,
    ShowDetailsOnHoverDirective
  ],
  styleUrl: './car-list.css',
  templateUrl: './car-list.html'
})
export class CarList implements OnInit{
  displayedColumns:string[] = ['Year', 'Color', 'Brand', 'Model', 'AWD'];
  carList: Car[] = [];
  error: string | null = null; //Var to hold an error message

  constructor (private carService: CarService){
    //this constructor is primarily used for dependency injection
  }

  ngOnInit(){
    //This lifecycle hook is a good place to fetch and init our data
    this.carService.getCars().subscribe({
      next: (data: Car[]) =>{
        this.carList = data;
        this.error = null;
      },
      error:(err: any) => {
        this.error = 'Error fetching Cars';
        console.error("Error fetching Cars", err)
      },
      complete: () => console.log("Car data fetch complete!")
    });

  }


  selectedCar?: Car;
  selectCar(car: Car) {
    this.selectedCar = car;
  }

}
