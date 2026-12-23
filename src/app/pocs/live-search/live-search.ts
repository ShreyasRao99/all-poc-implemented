import { Component, effect, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { distinctUntilChanged, debounceTime, switchMap, of, catchError } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { Pokemon } from '../../../types/pokemon.type';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-live-search',
  styleUrl: './live-search.css',
  templateUrl: './live-search.html',
})
export class LiveSearch {
  searchText = signal('');
  apiService = inject(ApiService);
  pokemonDetails = signal<Pokemon | null>(null);
  constructor() {
    toObservable(this.searchText)
      .pipe(debounceTime(300), distinctUntilChanged())
      .pipe(
        switchMap((term) => {
          return this.apiService.getPokemonData(`pokemon/${term}`).pipe(
            catchError((err) => {
              return of({ status: 'not-found', error: err });
            }),
          );
        }),
      )
      .subscribe({
        next: (res) => {
          console.log(res);
        },
      });
  }
}
