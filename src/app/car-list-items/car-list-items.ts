import {Component, Input} from '@angular/core';
import {NgIf} from '@angular/common';
import {Car} from '../Shared/Module/car';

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
  @Input() car?:Car;

}
