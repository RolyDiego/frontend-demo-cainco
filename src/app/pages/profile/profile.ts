import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-profile',
  imports: [RouterLink, MatIconModule, MatButtonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile {
  user = {
    name: 'Usuario Tucapp',
    email: 'usuario@tucapp.com',
    phone: '+591 70000000',
    city: 'Santa Cruz de la Sierra',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330'
  };
}