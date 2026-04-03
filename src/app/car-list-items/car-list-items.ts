import {Component, Input, OnInit} from '@angular/core';
import {Car} from '../Shared/Module/car';
import {CurrencyPipe, NgIf} from "@angular/common";
import {ActivatedRoute, Router} from '@angular/router';
import {CarService} from '../Services/car.service';

@Component({
  selector: 'app-car-list-items',
  standalone: true,
  imports: [
    NgIf,
    CurrencyPipe
  ],
  templateUrl: './car-list-items.html',
  styleUrl: './car-list-items.css',
})

export class CarListItems implements OnInit{
  car: Car | undefined; //The student to display
  carList: Car[] = [];// to store the list of students
  currentIndex: number = 0;//to track the current index
  error: string|null = null;//to store any errors

  constructor(
    private route: ActivatedRoute,
    private carService: CarService,
    private router: Router
  ) {}

//rewrite onInit to get the list of students and the current student
  ngOnInit(): void {
    this.carService.getCars().subscribe({
      next: (cars: Car[]) => {
        this.carList = cars;
        this.error = null; // Clear any previous errors

        // Subscribe to paramMap changes to update the page view
        this.route.paramMap.subscribe(params => {
          const year = Number(params.get('year'));
          if (year) {
            this.currentIndex = this.carList.findIndex(car => car.year === year);
            this.car = this.carList[this.currentIndex];
          }
        });
      },
      error: (err) => {
        this.error = 'Error fetching cars';
        console.error('Error fetching cars:', err);
      }
    });
  }

//function to go back to student-list view
  goBack(): void {
    this.router.navigate(['/cars']);
  }

//function to move foward through array with overflow protection
  goForward(): void {
    if (this.currentIndex < this.carList.length - 1) {
      this.currentIndex++;
      this.router.navigate(['/cars', this.carList[this.currentIndex].year]);
    }
  }

//function to move backward through array with overflow protection
  goBackward(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.router.navigate(['/cars', this.carList[this.currentIndex].year]);
    }
  }

}


