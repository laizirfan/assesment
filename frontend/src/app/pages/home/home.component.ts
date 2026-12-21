import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HomePageData } from '../../core/models/hotel.model';
import { HotelApiService } from '../../core/services/hotel-api.service';
import { StateBoxComponent } from '../../shared/state-box/state-box.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, StateBoxComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  homeData: HomePageData | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(
    private hotelApi: HotelApiService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadHomePage();
  }

  loadHomePage(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.changeDetector.detectChanges();

    this.hotelApi.getHomePage().subscribe({
      next: (data) => {
        this.homeData = data;
        this.isLoading = false;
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

  getIconClass(iconClass: string): string {
    if (iconClass && iconClass.trim().length > 0) {
      return iconClass;
    } else {
      return 'bi bi-check-circle';
    }
  }
  
}
