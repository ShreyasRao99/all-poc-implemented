import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, OnDestroy, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval, Subscription, take } from 'rxjs';

@Component({
  imports: [AsyncPipe],
  selector: 'app-mem-leak-fix',
  styleUrl: './mem-leak-fix.css',
  templateUrl: './mem-leak-fix.html',
})
export class MemLeakFix implements OnInit, OnDestroy {
  private destroyRef = inject(DestroyRef)
   private streamonDestroy = interval(2000).pipe(take(100));
   private streamTakeUntil = interval(2000).pipe(take(100));
   private streamAsync = interval(2000).pipe(take(100));
   private subscriptions:Subscription[] = [];

  ngOnInit(): void {
    this.subscriptions.push(this.streamonDestroy.subscribe((res)=>{
      console.log(res,'OnDestroy');
      console.log((window.performance as any).memory.usedJSHeapSize)
    }))
    this.streamTakeUntil.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((res)=>{
      console.log(res,'takeUntil');
      console.log((window.performance as any).memory.usedJSHeapSize)
    })
    // this.streamAsync.subscribe((res)=>{
    //   console.log(res,'takeUntil');
    //   console.log((window.performance as any).memory.usedJSHeapSize)
    // })
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((sub:Subscription)=>sub.unsubscribe())
  }
 
}
