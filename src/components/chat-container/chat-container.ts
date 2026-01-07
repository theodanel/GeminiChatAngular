import { Component, inject } from '@angular/core';
import { GeminiService } from '../../app/services/gemini';
import { Message } from '../../app/models/message.model';
import { MessageList } from '../message-list/message-list';
import { MessageInputComponent } from '../message-input/message-input';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat-container',
  standalone: true,
  imports: [MessageList, MessageInputComponent, CommonModule],
  templateUrl: './chat-container.html',
  styleUrl: './chat-container.css'
})
export class ChatContainer {
  private geminiService = inject(GeminiService);

  messages: Message[] = [];
  isLoading: boolean = false;
  errorMessage: string | null = null;

  onSendMessage(text: string) {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: text,
      role: 'user',
      timestamp: new Date()
    };

    this.messages.push(userMessage);

    this.isLoading = true;
    this.errorMessage = null;

    this.geminiService.sendMessage(text).subscribe({
      next: (response) => {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: response,
          role: 'assistant',
          timestamp: new Date()
        };
        this.messages.push(aiMessage);
      },
      error: (err) => {
        this.errorMessage = "L'IA ne répond pas. Veuillez réessayer.";
        this.isLoading = false;
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
}
