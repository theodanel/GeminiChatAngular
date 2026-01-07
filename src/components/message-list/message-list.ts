import { Component, input } from '@angular/core';
import { Message } from '../../app/models/message.model';
import { MessageItemComponent } from '../message-item/message-item';

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [MessageItemComponent],
  templateUrl: './message-list.html',
  styleUrl: './message-list.css',
})
export class MessageList {
  messages = input<Message[]>([]);
  isLoading = input<boolean>(false);
}
