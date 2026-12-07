import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hectogramToKg',
})
export class HectogramToKgPipe implements PipeTransform {
  transform(value: number | null | undefined): number {
    if(!value || isNaN(value)) return 0;
    return value/10;
  }
}
