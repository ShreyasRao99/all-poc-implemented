import { Component, inject, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { concatMap, take, timer } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-interceptor-uses',
  styleUrl: './interceptor-uses.css',
  templateUrl: './interceptor-uses.html',
})
export class InterceptorUses {
  apiService = inject(ApiService);
  count = this.apiService.count;

  callAPIOnce() {
    this.apiService.getPokemonData('/pokemon/1').subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  callAPITwiceWDelay() {
    timer(0, 2000)
      .pipe(take(2),concatMap(() => this.apiService.getLimitedPokemon(`pokemon?limit=1000&offset=0`)))
      .subscribe({
        next: (res) => {
          console.log(res);
        },
        error: (err) => {
          console.log(err);
        },
      });
  }
  callAPIWError() {
      this.apiService.getPokemonData('/pokemon/xyz')
      .subscribe({
        next: (res) => {
          console.log(res);
        },
        error: (err) => {
          console.log(err);
        },
      });
  }
}
