import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  BehaviorSubject,
  catchError,
  debounceTime,
  distinctUntilChanged,
  EMPTY,
  interval,
  Subject,
  switchMap,
  take,
} from 'rxjs';
import { ApiService } from '../../services/api.service';

@Component({
  imports: [AsyncPipe, JsonPipe],
  selector: 'app-interop',
  styleUrl: './interop.css',
  templateUrl: './interop.html',
})
export class Interop {
  private interval$ = interval(500).pipe(take(5));
  private intervalSignal = toSignal(this.interval$, {
    initialValue: 0,
  });
  private apiservice = inject(ApiService);
  elemSubject$ = new BehaviorSubject<string>('Water');
  elemSignal = toSignal(this.elemSubject$);
  pokeName$ = new Subject();
  pokemonData = toSignal(
    this.pokeName$.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((name) => {
        return this.apiservice.getPokemonData(`/pokemon/${name}`).pipe(
          catchError((err) => {
            return EMPTY;
          }),
        );
      }),
    ),
  );

  changeElem(elem: string) {
    this.elemSubject$.next(elem);
  }

  callAPI(event: Event) {
    console.log(event);
    const name = (event.target as HTMLInputElement).value;
    this.pokeName$.next(name);
  }
}
