import { Service } from '@angular/core';
import { AsyncSubject, BehaviorSubject, ReplaySubject, Subject } from 'rxjs';

@Service()
export class EventsService {
  private notify$ = new Subject();
  notifySubject = this.notify$.asObservable();

  private user$ = new BehaviorSubject<string>('Guest');
  userSubject = this.user$.asObservable();

  private activity$ = new ReplaySubject<string>(3);
  activitySubject = this.activity$.asObservable();

  private config$ = new AsyncSubject<{theme:string}>();
  configSubject = this.config$.asObservable();

  notify(message:string) {
    this.notify$.next(message);
  }

  login(name:string) {  
    this.user$.next(name);
  }

  logActivity(text:string) {  
    this.activity$.next(text);
  }

  loadConfig() {  
    this.config$.next({ theme: 'light' });
    this.config$.next({ theme: 'dark' });
    this.config$.complete();
  }
}
