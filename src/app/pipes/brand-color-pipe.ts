import { Pipe, PipeTransform } from '@angular/core';
import {Car} from '../Shared/Module/car';

@Pipe({
  name: 'brandColor',
})
export class BrandColorPipe implements PipeTransform {

  transform(car: Car): string {
    return `${car.color} ${car.brand}`;
  }

}
