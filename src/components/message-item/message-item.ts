import { Component, input } from '@angular/core';
import { CommonModule, DatePipe, UpperCasePipe } from '@angular/common';
import { Message } from '../../app/models/message.model';

@Component({
  selector: 'app-message-item',
  standalone: true,
  imports: [DatePipe, CommonModule],
  templateUrl: './message-item.html',
  styleUrl: './message-item.css'
})
export class MessageItemComponent {
  message = input.required<Message>();
}
