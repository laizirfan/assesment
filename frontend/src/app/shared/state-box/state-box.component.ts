import { Component, EventEmitter, Input, Output } from '@angular/core';

// Reusable message box for Loading, Empty, and Error states across all pages.
@Component({
  selector: 'app-state-box',
  templateUrl: './state-box.component.html',
  styleUrl: './state-box.component.css'
})
export class StateBoxComponent {
  // Choose one mode: 'loading', 'empty', or 'error'.
  @Input() mode: 'loading' | 'empty' | 'error' = 'loading';
  @Input() title = '';
  @Input() message = '';
  @Input() showRetry = false;

  // Tells the parent page when the user clicks the Retry button.
  @Output() retryClicked = new EventEmitter<void>();

  // Called when the Retry button is pressed.
  onRetry(): void {
    this.retryClicked.emit();
  }
}
