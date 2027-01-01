import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'slow',
  standalone: true,
  pure: true
})
export class SlowPipe implements PipeTransform {

  transform(name: string): string {
    const end = performance.now() + 0.2;

    while (performance.now() < end) {}

    return name;
  }
}