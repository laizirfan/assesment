import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Shared footer displayed at the bottom of every page.
@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  // Stores the current year automatically for the copyright line.
  currentYear = new Date().getFullYear();
}
