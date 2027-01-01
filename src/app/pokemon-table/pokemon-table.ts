import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SlowPipe } from '../common/pipes/slow-pipe';

@Component({
  selector: 'app-pokemon-table',
  imports: [SlowPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <table>
      @for (name of rows(); track name) {
        <tr>
          <td>{{ name | slow }}</td>
        </tr>
      }
    </table>
  `,
})
export class PokemonTable {
  rows = input.required<string[]>();
}