import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [
    RouterLink,
    FormsModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(private router: Router) {}

  login() {
    this.loading = true;
    this.errorMessage = '';

    setTimeout(() => {
      const demoUser = {
        id: 1,
        first_name: 'Usuario',
        last_name: 'Demo',
        email: this.email || 'demo@tucapp.com'
      };

      localStorage.setItem('tucapp_token', 'demo-token');
      localStorage.setItem('tucapp_user', JSON.stringify(demoUser));

      this.loading = false;
      window.location.href = '/';
    }, 600);
  }
}