import { Component, computed, signal } from '@angular/core';
import { PokemonTable } from '../../pokemon-table/pokemon-table';

@Component({
  selector: 'app-app-pokedex-page',
  imports: [PokemonTable],
  template: `
    <div class="mx-4">
      <textarea placeholder="Type a note" (input)="onType()"></textarea>
      <input placeholder="Filter" (input)="query.set($any($event.target).value)" />
      <app-pokemon-table [rows]="filtered()" />
    </div>
  `,
})
export class AppPokedexPage {
  readonly names = Array.from({ length: 1000 }, (_, i) => 'Pokemon ' + (i + 1));
  readonly query = signal('');
  readonly filtered = computed(() =>
    this.names.filter((n) => n.toLowerCase().includes(this.query().toLowerCase())),
  );

  onType() {} // an event is enough to make Angular check for changes
}
