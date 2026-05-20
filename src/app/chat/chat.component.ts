import { Component } from '@angular/core';
import { ChatService, ChatMessage } from '../chat.service';


@Component({
  selector: 'app-chat',
  standalone: false,
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css',
})
export class ChatComponent {
  messages: ChatMessage[] = [];
  inputMessage: string = '';
  isLoading: boolean = false;

  constructor(private chatService : ChatService) {
  }

  sendMessage() {
    if (!this.inputMessage.trim() || this.isLoading) return;

    this.addUserMessage(this.inputMessage);
    const userMessage = this.inputMessage;
    this.inputMessage = '';
    this.isLoading = true;

    this.chatService.sendMessage(userMessage).subscribe({
      next: (response) => {
        this.addBotMessage(response.response);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error:', error);
        this.addBotMessage("Sorry, there was an error. Please try again.");
        this.isLoading = false;
      }
    });
  }

  private addUserMessage(text: string) {
    this.messages.push({
      text: text,
      sender: 'user',
      timestamp: new Date()
    });
  }

  private addBotMessage(text: string) {
    this.messages.push({
      text: text,
      sender: 'bot',
      timestamp: new Date()
    });
  }

}
