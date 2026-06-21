import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { ExperienceCard } from '../../shared/experience-card/experience-card';

@Component({
  selector: 'app-favorites',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule,
    ExperienceCard,
    EmptyState
  ],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss'
})
export class Favorites {
  favoriteItems = [
    {
      id: 1,
      title: 'Festival Cultural Santa Cruz',
      subtitle: 'Música, arte, gastronomía y tradición local.',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30',
      category: 'Evento',
      date: 'Sábado • 18:00',
      location: 'Campo Ferial',
      routeBase: '/eventos'
    },
    {
      id: 1,
      title: 'Plaza 24 de Septiembre',
      subtitle: 'El corazón histórico de Santa Cruz.',
      image: '/images/plaza.jpg',
      category: 'Lugar',
      date: 'Abierto todo el día',
      location: 'Centro',
      routeBase: '/lugares'
    },
    {
      id: 3,
      title: 'Restaurante típico',
      subtitle: 'Sabores cambas y comida local.',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5',
      category: 'Gastronomía',
      date: 'Hoy abierto',
      location: 'Equipetrol',
      routeBase: '/lugares'
    }
  ];
}