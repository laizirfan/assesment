import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AboutPageData, InquiryPayload, RoomItem } from '../../core/models/hotel.model';
import { HotelApiService } from '../../core/services/hotel-api.service';
import { StateBoxComponent } from '../../shared/state-box/state-box.component';

// About & Contact page showing hotel profile, milestones, team, and inquiry form.
@Component({
  selector: 'app-about',
  imports: [FormsModule, StateBoxComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {
  // Stores About page content loaded from Strapi.
  aboutData: AboutPageData | null = null;

  // Room title options shown inside the inquiry form dropdown.
  roomOptions: string[] = [];

  // Screen state flags for page content loading.
  isLoading = false;
  errorMessage = '';

  // Form field values entered by the guest.
  fullName = '';
  email = '';
  phone = '';
  selectedRoom = 'General Inquiry';
  checkInDate = '';
  checkOutDate = '';
  guests = 2;
  message = '';

  // Form submission state flags and messages.
  isSubmitting = false;
  formSuccessMessage = '';
  formErrorMessage = '';
  fieldErrors: {
    fullName: string;
    email: string;
    dates: string;
    message: string;
  } = {
    fullName: '',
    email: '',
    dates: '',
    message: ''
  };

  constructor(
    private hotelApi: HotelApiService,
    private route: ActivatedRoute,
    private changeDetector: ChangeDetectorRef
  ) {}

  // Runs once when the About & Contact page opens.
  ngOnInit(): void {
    this.readPreselectedRoomFromUrl();
    this.loadAboutPage();
    this.loadRoomOptions();
  }

  // Checks if the visitor clicked "Inquire Now" on a specific room card.
  readPreselectedRoomFromUrl(): void {
    this.route.queryParamMap.subscribe((params) => {
      const roomName = params.get('room');
      if (roomName && roomName.trim().length > 0) {
        this.selectedRoom = roomName;
        this.changeDetector.detectChanges();
      }
    });
  }

  // Loads hotel profile, milestones, and team members from the API service.
  loadAboutPage(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.changeDetector.detectChanges();

    this.hotelApi.getAboutPage().subscribe({
      next: (data) => {
        this.aboutData = data;
        this.isLoading = false;
        this.changeDetector.detectChanges();
      },
      error: (err: Error) => {
        this.aboutData = null;
        this.isLoading = false;
        this.errorMessage = err.message || 'Unable to load the about page.';
        this.changeDetector.detectChanges();
      }
    });
  }

  // Loads room titles so the inquiry dropdown matches the rooms stored in Strapi.
  loadRoomOptions(): void {
    this.hotelApi.getRooms().subscribe({
      next: (rooms: RoomItem[]) => {
        const titles: string[] = [];
        for (let i = 0; i < rooms.length; i++) {
          titles.push(rooms[i].title);
        }
        this.roomOptions = titles;
        this.changeDetector.detectChanges();
      },
      error: () => {
        // If room options fail to load, the user can still send a General Inquiry.
        this.roomOptions = [];
      }
    });
  }

  // Creates two-letter initials (like "AM") for team member avatar badges.
  getInitials(fullName: string): string {
    const parts = fullName.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    } else if (parts.length === 1 && parts[0].length > 0) {
      return parts[0][0].toUpperCase();
    } else {
      return 'AB';
    }
  }

  // Clears previous validation messages before checking the form again.
  clearFormMessages(): void {
    this.formSuccessMessage = '';
    this.formErrorMessage = '';
    this.fieldErrors = {
      fullName: '',
      email: '',
      dates: '',
      message: ''
    };
  }

  // Checks all required form fields using simple if / else rules.
  validateForm(): boolean {
    let isValid = true;
    const trimmedName = this.fullName.trim();
    const trimmedEmail = this.email.trim();
    const trimmedMessage = this.message.trim();

    if (trimmedName.length === 0) {
      this.fieldErrors.fullName = 'Please enter your full name.';
      isValid = false;
    } else if (trimmedName.length < 2) {
      this.fieldErrors.fullName = 'Name must be at least 2 characters long.';
      isValid = false;
    }

    if (trimmedEmail.length === 0) {
      this.fieldErrors.email = 'Please enter your email address.';
      isValid = false;
    } else if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      this.fieldErrors.email = 'Please enter a valid email address.';
      isValid = false;
    }

    if (this.checkInDate && this.checkOutDate) {
      if (this.checkOutDate <= this.checkInDate) {
        this.fieldErrors.dates = 'Check-out date must be after the check-in date.';
        isValid = false;
      }
    }

    if (trimmedMessage.length === 0) {
      this.fieldErrors.message = 'Please enter a short message or inquiry.';
      isValid = false;
    } else if (trimmedMessage.length < 10) {
      this.fieldErrors.message = 'Please write at least 10 characters so we can help you better.';
      isValid = false;
    }

    return isValid;
  }

  // Resets the inquiry form fields after a successful submission.
  resetFormFields(): void {
    this.fullName = '';
    this.email = '';
    this.phone = '';
    this.selectedRoom = 'General Inquiry';
    this.checkInDate = '';
    this.checkOutDate = '';
    this.guests = 2;
    this.message = '';
  }

  // Validates the form and sends the inquiry payload to Strapi via HTTP POST.
  submitForm(): void {
    this.clearFormMessages();

    const isFormValid = this.validateForm();
    if (!isFormValid) {
      this.formErrorMessage = 'Please fix the highlighted fields before submitting.';
      this.changeDetector.detectChanges();
      return;
    }

    const payload: InquiryPayload = {
      fullName: this.fullName.trim(),
      email: this.email.trim(),
      phone: this.phone.trim(),
      roomType: this.selectedRoom,
      checkInDate: this.checkInDate,
      checkOutDate: this.checkOutDate,
      guests: this.guests,
      message: this.message.trim()
    };

    this.isSubmitting = true;
    this.changeDetector.detectChanges();

    this.hotelApi.submitInquiry(payload).subscribe({
      next: (result) => {
        this.isSubmitting = false;
        this.formSuccessMessage = result.message;
        this.resetFormFields();
        this.changeDetector.detectChanges();
      },
      error: (err: Error) => {
        this.isSubmitting = false;
        this.formErrorMessage = err.message || 'Unable to submit your inquiry right now.';
        this.changeDetector.detectChanges();
      }
    });
  }
}
