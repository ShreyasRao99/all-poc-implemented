import { Component, inject, OnDestroy } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { combineLatest, concatMap, delay, forkJoin, from, mergeMap, retry, Subject, takeUntil, tap, toArray } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe],
  selector: 'app-parallel-calls',
  styleUrl: './parallel-calls.css',
  templateUrl: './parallel-calls.html',
})
export class ParallelCalls implements OnDestroy {
  destroy$ = new Subject<void>();
  apiService = inject(ApiService);
  list$ = this.apiService.getLimitedPokemon('/pokemon?limit=100');
  type$ = this.apiService.getPokemonData('/pokemon/1');
  featured$ = this.apiService.getPokemonData('/pokemon/bulbasaur');

  readonly dashboard$ = forkJoin({
    list: this.list$,
    type: this.type$,
    featured: this.featured$,
  });

  readonly combined$ = combineLatest({
    list: this.list$,
    type: this.type$,
    featured: this.featured$,
  });

  concatMapExample() {
    this.apiService
      .getLimitedPokemon('/pokemon?limit=100')
      .pipe(
        concatMap((res1) => {
          return this.apiService
            .getPokemonData('/pokemon/1')
            .pipe(tap((res) => console.log('from tap', res, 'from above', res1)));
        }),
        concatMap((res2) => {
          return this.apiService
            .getPokemonData('/pokemon/bulbasaur')
            .pipe(tap((res) => console.log('from tap', res, 'from above', res2)));
        }),
      )
      .subscribe(() => console.log('over'));
  }

  mergeMapExample() {
    this.apiService
      .getLimitedPokemon('pokemon?limit=5')
      .pipe(
        mergeMap((res) => from(res.results)),
        mergeMap((res1) => this.apiService.getDataFromURL(res1.url)),
        toArray()
      )
      .subscribe((res) => console.log(res));
    // from([1,2,3]).pipe(mergeMap((id)=>{
    //   return this.apiService.getPokemonData(`pokemon/${id}`);
    // })).subscribe(res=>console.log(res));
  }

  retryExample() {
    this.apiService
      .getLimitedPokemon('/pokemn?limit=100')
      .pipe(retry(3),takeUntil(this.destroy$))
      .subscribe({
        next: () => console.log('success'),
        error: () => alert('see this alert only once after all 3 retry fail'),
      });
  }

  ngOnDestroy(): void {
   this.destroy$.next();
   this.destroy$.complete();
  }
}
