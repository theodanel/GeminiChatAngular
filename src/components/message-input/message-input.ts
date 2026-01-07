import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-message-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './message-input.html',
  styleUrls: ['./message-input.css']
})
export class MessageInputComponent {
  messageText: string = '';

  @Output() sendMessage = new EventEmitter<string>();

  onFormSubmit() {
    if (this.messageText !== '') {
      this.sendMessage.emit(this.messageText);
      this.messageText = '';
    }
  }

  onKeyDown(event: any) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onFormSubmit();
    }
  }
}
