import { Component, inject } from '@angular/core';
import { EventsService } from '../../services/events-service';

@Component({
  imports: [],
  selector: 'app-subjects',
  styleUrl: './subjects.css',
  template: `
    <div class="mx-2">
      <button class="btn btn-success btn-sm mx-2" (click)="notify()">Notify</button>
      <button class="btn btn-success btn-sm mx-2" (click)="login()">Login</button>
      <button class="btn btn-success btn-sm mx-2" (click)="logActivity()">Log activity</button>
      <button class="btn btn-success btn-sm mx-2" (click)="loadConfig()">Load config</button>
      <button class="btn btn-success btn-sm mx-2" (click)="listen('LATE')">Subscribe late</button>
    </div>
  `,
})
export class Subjects {
  private readonly events = inject(EventsService);
  private n = 0; // counter for notifications: n1, n2, n3...
  private a = 0; // counter for activity: a1, a2, a3...

  constructor() {
    this.listen('EARLY');
  }

  // TODO: subscribe to the four streams and log: console.log(label, 'notifications', value)
  listen(label: string) {
  this.events.notifySubject.subscribe((v) => console.log(label, 'notifications', v));
  this.events.userSubject.subscribe((v) => console.log(label, 'user', v));
  this.events.activitySubject.subscribe((v) => console.log(label, 'activity', v));
  this.events.configSubject.subscribe((v) => console.log(label, 'config', v));
}

  notify() {
    this.events.notify('n' + ++this.n);
  }
  login() {
    this.events.login('Ash');
  }
  logActivity() {
    this.events.logActivity('a' + ++this.a);
  }
  loadConfig() {
    this.events.loadConfig();
  }
}
