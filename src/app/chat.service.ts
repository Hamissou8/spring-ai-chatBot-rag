import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private apiUrl = 'http://localhost:8080/chat/ask';

  constructor(private http: HttpClient) {}

  sendMessage(message: string): Observable<{response: string}> {
    return this.http.post<{response: string}>(this.apiUrl, { message });
  }
}
