import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  credentials = {
    username: '',
    password: '',
  };

  message = '';

  constructor(private http: HttpClient) {}

  login(): void {
    this.message = 'Try to login...';

    this.http.post('/api/login', this.credentials).subscribe({
      next: (response: any) => {
        this.message = response.message;
      },
      error: (err) => {
        this.message = 'failed to login';
      }
    })
  }
}
