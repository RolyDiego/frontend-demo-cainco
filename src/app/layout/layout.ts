import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';

@Component({
  selector: 'app-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss'
})
export class Layout {
  mobileMenuOpened = false;

  isLoggedIn = signal(!!localStorage.getItem('tucapp_token'));

  menuItems = [
    { label: 'Inicio', route: '/' },
    { label: 'Eventos', route: '/eventos' },
    { label: 'Lugares', route: '/lugares' },
    { label: 'Categorías', route: '/categorias' },
    { label: 'Mapa', route: '/mapa' },
    { label: 'Recomendaciones', route: '/recomendaciones' }
  ];

  constructor(private router: Router) {}

  toggleMenu() {
    this.mobileMenuOpened = !this.mobileMenuOpened;
  }

  closeMenu() {
    this.mobileMenuOpened = false;
  }

  logout() {
    localStorage.removeItem('tucapp_token');
    localStorage.removeItem('tucapp_user');
    this.isLoggedIn.set(false);
    this.router.navigate(['/']);
  }
}