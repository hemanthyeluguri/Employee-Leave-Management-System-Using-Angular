import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
   currentView = 'dashboard';

  ngOnInit() {
    // Listen for navigation events
    document.addEventListener('viewChange', (event: any) => {
      this.currentView = event.detail;
    });
  }
}
