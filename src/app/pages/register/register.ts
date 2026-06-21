import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-register',
  imports: [
    RouterLink,
    FormsModule,
    MatButtonModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  passwordConfirmation = '';

  loading = false;
  errorMessage = '';

  constructor(private router: Router) {}

  register() {
    this.loading = true;
    this.errorMessage = '';

    if (this.password !== this.passwordConfirmation) {
      this.loading = false;
      this.errorMessage = 'Las contraseñas no coinciden.';
      return;
    }

    setTimeout(() => {
      const demoUser = {
        id: 1,
        first_name: this.firstName || 'Usuario',
        last_name: this.lastName || 'Demo',
        email: this.email || 'demo@tucapp.com'
      };

      localStorage.setItem('tucapp_token', 'demo-token');
      localStorage.setItem('tucapp_user', JSON.stringify(demoUser));

      this.loading = false;
      window.location.href = '/';
    }, 600);
  }
}