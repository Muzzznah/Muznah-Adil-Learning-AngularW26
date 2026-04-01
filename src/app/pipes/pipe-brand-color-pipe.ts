import { Pipe, PipeTransform } from '@angular/core';
import {Car} from "../Shared/Module/car";
@Pipe({
  name: 'pipeBrandColor',
  standalone: true
})
export class PipeBrandColorPipe implements PipeTransform {
  transform(car: Car): string {
    return `${car.color} ${car.brand}`;
  }
}
