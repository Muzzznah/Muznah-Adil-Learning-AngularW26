import {Component, Input} from '@angular/core';
import {NgIf} from '@angular/common';
import {Car} from '../Shared/Module/car';
import {CarService} from '../Services/car.service';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-car-list-items',
  imports: [
    NgIf
  ],
  standalone: true,
  templateUrl: './car-list-items.html',
  styleUrl: './car-list-items.css',
})

export class CarListItems {
  car: Car | undefined; //The student to display
  carList: Car[] = [];// to store the list of students
  currentIndex: number = 0;//to track the current index

  constructor(
    private route: ActivatedRoute,
    private carService: CarService,
    private router: Router
  ) {}
//rewrite onInit to get the list of students and the current student
  ngOnInit(): void {
    this.carService.getCars().subscribe(cars => {
      this.carList = cars;

      // Subscribe to paramMap changes to actually see the page changing
      //If we dont do this, the URL will change but the view will not
      this.route.paramMap.subscribe(params => {
        const year = Number(params.get('year'));
        if (year) {
          this.currentIndex = this.carList.findIndex(car => car.year === year);
          this.car = this.carList[this.currentIndex];
        }
      });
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
