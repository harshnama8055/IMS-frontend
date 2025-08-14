import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {FormsModule} from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive , NgIf ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'IMSfront';
  isSidebarOpen = window.innerWidth > 1000;
  public readonly window = window;

  isNotificationOpen = false;
  isAvatarOpen = false;

  toggleDropdown(type: 'notification' | 'avatar', event: MouseEvent) {
    event.stopPropagation(); // Prevent click-outside from firing
    if (type === 'notification') {
      this.isNotificationOpen = !this.isNotificationOpen;
      this.isAvatarOpen = false;
    } else {
      this.isAvatarOpen = !this.isAvatarOpen;
      this.isNotificationOpen = false;
    }
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (
      !target.closest('.notification-container') &&
      !target.closest('.avatar-container')
    ) {
      this.isNotificationOpen = false;
      this.isAvatarOpen = false;
    }
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  @HostListener('window:resize')
  onResize() {
    this.isSidebarOpen = window.innerWidth > 1000;
  }
}
