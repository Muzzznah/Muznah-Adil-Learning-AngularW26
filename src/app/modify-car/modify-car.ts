import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {Car} from '../Shared/Module/car';
import {CarService} from '../Services/car.service';
import {NgIf} from "@angular/common";
import {HighlightOnFocusDirective} from '../directives/highlight-on-focus';
@Component({
  selector: 'app-modify-car',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    ReactiveFormsModule,
    HighlightOnFocusDirective,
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
      year: [carService.generateNewYear()], //ID is required
      color: ['', Validators.required],//First name is required
      brand: ['', Validators.required],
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
      if (car.year) {
        this.carService.updateCar(car).subscribe(() => this.router.navigate(['/cars']));
      } else {
        car.year = this.carService.generateNewYear(); // This method will create a new ID
        this.carService.addCar(car).subscribe(() => this.router.navigate(['/cars']));
      }
    }
  }

  onDelete(): void {
    const year = this.carForm.value.year;
    if (year) {
      this.carService.deleteCar(year).subscribe(() => this.router.navigate(['/cars']));
    }
  }

  navigateToCarList(): void {
    this.router.navigate(['/cars']);
  }

}
