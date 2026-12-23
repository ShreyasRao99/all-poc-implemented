import { Component, inject } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { delay, share, pipe, shareReplay } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-sharing-operators',
  styleUrl: './sharing-operators.css',
  templateUrl: './sharing-operators.html',
})
export class SharingOperators {
  apiService = inject(ApiService);
  pokemon$ = this.apiService.getPikachu();
  sharePokemon$ = this.apiService.getPikachu().pipe(share());
  shareReplayPokemon$ = this.apiService.getPikachu().pipe(shareReplay());

  getStarted1() {
    this.pokemon$.subscribe();
    this.pokemon$.subscribe();
    this.pokemon$.subscribe();
    setTimeout(() => {
      this.pokemon$.subscribe();
    }, 3000);
  }

  getStarted2() {
    this.sharePokemon$.subscribe(() => console.log('1st sub ran'));
    this.sharePokemon$.subscribe(() => console.log('2nd sub ran'));
  }
  getStarted3() {
    this.shareReplayPokemon$.subscribe(() => console.log('1st sub ran'));
    setTimeout(() => {
      this.shareReplayPokemon$.subscribe(() => console.log('2nd sub ran'));
    }, 1000);
  }
}
