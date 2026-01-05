import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <mat-toolbar color="primary">
      <span>LoginAngular</span>
    </mat-toolbar>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
