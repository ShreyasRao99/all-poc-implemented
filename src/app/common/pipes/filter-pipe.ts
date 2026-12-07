import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
})
export class FilterPipe implements PipeTransform {
  transform(value: string, pokemonList : any): unknown {
    if(!value || value.length === 0) return pokemonList;
    const val = value.toLowerCase().trim();
    return pokemonList.filter((p:any) => p.includes(val));
  }
}
