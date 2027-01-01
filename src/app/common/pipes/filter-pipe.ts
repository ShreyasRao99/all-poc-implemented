import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  standalone: true
})
export class FilterPipe implements PipeTransform {
  transform(pokemonList: any[], value: string): any[] {
    if (!value || value.trim().length === 0) return pokemonList;
    console.log(value)
    const val = value.toLowerCase().trim();

    return pokemonList.filter((p: any) =>
      p.name.toLowerCase().includes(val)
    );
  }
}