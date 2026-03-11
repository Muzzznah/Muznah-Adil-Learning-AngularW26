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
  error: string | null = null;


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
    const year = Number(this.route.snapshot.paramMap.get('year'));
    if (year) {
      this.carService.getCarByYear(year).subscribe({
        next: car => {
          if (car) {
            this.carForm.patchValue(car);
          }
        },
        error: err => {
          this.error = 'Error fetching car';
          console.error('Error fetching car:', err);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.carForm.valid) {
      const car: Car = this.carForm.value;

      // Check if we're updating an existing student
      if (car.year) {
        this.carService.updateCar(car).subscribe(() => this.router.navigate(['/cars']));
      } else {
        car.year = this.carService.generateNewYear();
        this.carService.addCar(car).subscribe(() => this.router.navigate(['/cars']));
      }
    }
  }

  onDelete(): void {
    const year = this.carForm.value.year;
    if (year) {
      this.carService.deleteCar(year).subscribe(()=> this.router.navigate(['/cars']));
    }
  }

  navigateToCarList(): void {
    this.router.navigate(['/cars']);
  }
}
