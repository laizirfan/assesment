import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Shared top navigation bar displayed on every page of the website.
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  // Tracks whether the mobile dropdown menu is currently open or closed.
  isMenuOpen = false;

  // Toggles the mobile navigation menu when the hamburger button is clicked.
  toggleMenu(): void {
    if (this.isMenuOpen) {
      this.isMenuOpen = false;
    } else {
      this.isMenuOpen = true;
    }
  }

  // Closes the mobile navigation menu after a visitor clicks a page link.
  closeMenu(): void {
    this.isMenuOpen = false;
  }
}
