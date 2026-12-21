
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AboutPageData, InquiryPayload } from '../../core/models/hotel.model';
import { HotelApiService } from '../../core/services/hotel-api.service';
import { StateBoxComponent } from '../../shared/state-box/state-box.component';

@Component({
  selector: 'app-about',
  imports: [FormsModule, StateBoxComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {
  aboutData: AboutPageData | null = null;

  isLoading = false;
  errorMessage = '';

  fullName = '';
  email = '';
  selectedRoom = '';
  message = '';

  isSubmitting = false;
  formSuccessMessage = '';
  formErrorMessage = '';

  fieldErrors = {
    fullName: '',
    email: '',
    message: ''
  };

  constructor(
    private hotelApi: HotelApiService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadAboutPage();
  }

  loadAboutPage(): void {
    this.isLoading = true;
    this.errorMessage = '';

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

  clearFormMessages(): void {
    this.formSuccessMessage = '';
    this.formErrorMessage = '';
    this.fieldErrors = {
      fullName: '',
      email: '',
      message: ''
    };
  }

  validateForm(): boolean {
    let isValid = true;

    const name = this.fullName.trim();
    const email = this.email.trim();
    const message = this.message.trim();

    

    if (name.length < 2) {
      this.fieldErrors.fullName = 'Please enter a valid name.';
      isValid = false;
    }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {
  this.fieldErrors.email = 'Please enter a valid email address.';
  isValid = false;
}

    if (message.length < 10) {
      this.fieldErrors.message = 'Please enter at least 10 characters.';
      isValid = false;
    }

    return isValid;
  }

  resetFormFields(): void {
    this.fullName = '';
    this.email = '';
    this.selectedRoom = '';
    this.message = '';
  }

  submitForm(): void {
    this.clearFormMessages();

    if (!this.validateForm()) {
      this.formErrorMessage = 'Please fix the highlighted fields before submitting.';
      return;
    }

    const payload: InquiryPayload = {
      name: this.fullName.trim(),
      email: this.email.trim(),
      subject: this.selectedRoom.trim(),
      message: this.message.trim()
    };

    this.isSubmitting = true;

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
