import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HomePageData } from '../../core/models/hotel.model';
import { HotelApiService } from '../../core/services/hotel-api.service';
import { StateBoxComponent } from '../../shared/state-box/state-box.component';

// Home page showing the hero banner, hotel introduction, highlights, and call-to-action.
@Component({
  selector: 'app-home',
  imports: [RouterLink, StateBoxComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  // Stores the Home page data fetched from the API service.
  homeData: HomePageData | null = null;

  // Controls which UI state is shown to the visitor.
  isLoading = false;
  errorMessage = '';

  constructor(
    private hotelApi: HotelApiService,
    private changeDetector: ChangeDetectorRef
  ) {}

  // Runs once when the Home page opens.
  ngOnInit(): void {
    this.loadHomePage();
  }

  // Loads Home page content from the API service and updates the screen states.
  loadHomePage(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.changeDetector.detectChanges();

    this.hotelApi.getHomePage().subscribe({
      next: (data) => {
        this.homeData = data;
        this.isLoading = false;
        // Refresh the view after async data arrives.
        this.changeDetector.detectChanges();
      },
      error: (err: Error) => {
        this.homeData = null;
        this.isLoading = false;
        this.errorMessage = err.message || 'Unable to load the home page.';
        this.changeDetector.detectChanges();
      }
    });
  }

  // Returns a safe Bootstrap icon class if the CMS field is empty.
  getIconClass(iconClass: string): string {
    if (iconClass && iconClass.trim().length > 0) {
      return iconClass;
    } else {
      return 'bi bi-check-circle';
    }
  }
}
