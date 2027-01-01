import { Component, computed, effect, signal, untracked } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-effects',
  styleUrl: './effects.css',
  templateUrl: './effects.html',
})
export class Effects {
  private filter = signal('all');
  private user = signal('Ash');
  private count = signal(0);
  private price = signal(100);
  private qty = signal(2);
  private computedTotal = computed(()=>{
    return this.price() * this.qty();
  })
  private effectTotal = signal(0);

  constructor() {
    effect(() => {
      this.effectTotal.set(this.price() * this.qty());
      console.log(this.effectTotal())
      const user = untracked(this.user);
      setTimeout(() => {
        localStorage.setItem('filter-val', this.filter());
        console.log('filter item set with val', this.filter());
      }, 100);
      console.log('Current user', user);
      if(this.count()<5) this.count.update(c=>c+1);
    });
  }

  changeQty(qty:number){
    this.qty.set(qty);
    console.log(this.effectTotal());
    console.log(this.computedTotal());
  }

  changeFilterThrice() {
    this.filter.set('fire');
    this.filter.set('water');
    this.filter.set('grass');
  }
}
