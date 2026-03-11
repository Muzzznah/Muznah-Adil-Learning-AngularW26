import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {CarService} from '../Services/car.service';
import {Car} from '../Shared/Module/car';

@Component({
  selector: 'app-modify-car',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './modify-car.html',
  styleUrl: './modify-car.css',
})
export class ModifyCar implements OnInit {
  carForm: FormGroup;
  car: Car | undefined;


  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private carService: CarService,
    private router: Router
  ) {
    this.carForm = this.fb.group({
      year: ['', [Validators.required, Validators.min(1900)]], //ID is required
      color: ['', Validators.required],//First name is required
      brand: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      model: [''],
      awd: [false]
    });
  }

  ngOnInit(): void {
    const year = this.route.snapshot.paramMap.get('year');
    if (year) {
      this.carService.getCarByYear(+year).subscribe(car => {
        if(car) {
          this.car = car;

          this.carForm.patchValue(car);
        }
      });
    }
  }

  onSubmit(): void {
    const car: Car = this.carForm.value;

    // Check if we're updating an existing student
    if (car.year) {
      this.carService.updateCar(car);
    } else {
      // For adding a new student, generate a new ID
      const newYear = this.carService.generateNewYear(); // This method will create a new ID
      car.year = newYear;
      this.carService.addCar(car);
    }

    this.router.navigate(['/cars']);
  }

  onDelete(): void {
    const year = this.carForm.get('year')?.value;
    if (year) {
      this.carService.deleteCar(year);
      this.router.navigate(['/cars']);
    }
  }

  navigateToCarList(): void {
    this.router.navigate(['/cars']);
  }
}
