import { afterNextRender, Component, inject, Injector, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  imports: [],
  selector: 'app-list',
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List {
  private apiservice = inject(ApiService);
  private rows = signal<string[]>([]);
  private readonly injector = inject(Injector);
  private worker = new Worker(
    new URL('../../list-worker.worker.ts', import.meta.url)
  );

  constructor() {
    new PerformanceObserver((list) => {
      list.getEntries().forEach((e) => console.warn('long task', e.duration));
    }).observe({ type: 'longtask' });

    this.worker.onmessage = ({ data }) => {
  performance.measure('process', 'process-start');

  this.rows.set(data);
};
  }

  load() {
    performance.clearMarks();
    performance.clearMeasures();
    performance.mark('fetch-start');

    this.apiservice.getLimitedPokemon('pokemon?limit=200').subscribe((list) => {
      performance.measure('fetch', 'fetch-start');

      performance.mark('process-start');
       const names = list.results.map((p) => p.name);

        this.worker.postMessage(names);
      performance.measure('process', 'process-start');

      performance.mark('render-start');
      afterNextRender(
        () => {
          performance.measure('render', 'render-start');
          console.table(
            performance.getEntriesByType('measure').map((m) => ({ name: m.name, ms: m.duration })),
          );
        },
        { injector: this.injector },
      );
    });
  }
  private slowWork(name: string): string {
    const end = performance.now() + 20;
    while (performance.now() < end) {}
    return name.toUpperCase();
  }
}
