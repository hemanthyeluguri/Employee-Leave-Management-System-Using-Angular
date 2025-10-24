import { Component } from '@angular/core';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent {
  activeView = 'dashboard';

  setActiveView(view: string) {
    this.activeView = view;
    // Emit event for parent component to handle view changes
    const event = new CustomEvent('viewChange', { detail: view });
    document.dispatchEvent(event);
  }
}
