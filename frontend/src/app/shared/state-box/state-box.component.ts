import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-state-box',
  templateUrl: './state-box.component.html',
  styleUrl: './state-box.component.css'
})
export class StateBoxComponent {
  @Input() mode: 'loading' | 'empty' | 'error' = 'loading';
  @Input() title = '';
  @Input() message = '';
  @Input() showRetry = false;

  @Output() retryClicked = new EventEmitter<void>();

  onRetry(): void {
    this.retryClicked.emit();
  }
}
