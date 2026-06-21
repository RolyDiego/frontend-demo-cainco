import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { ExperienceCard } from '../../shared/experience-card/experience-card';

@Component({
  selector: 'app-recommendations',
  imports: [RouterLink, MatIconModule, MatButtonModule, ExperienceCard, EmptyState],
  templateUrl: './recommendations.html',
  styleUrl: './recommendations.scss'
})
export class Recommendations {
  recommendations = [
    {
      id: 1,
      title: 'Festival Cultural Santa Cruz',
      subtitle: 'Recomendado porque te interesa cultura y música.',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30',
      category: 'Evento',
      date: 'Sábado • 18:00',
      location: 'Campo Ferial',
      routeBase: '/eventos',
      reason: 'Alta afinidad con tus preferencias'
    },
    {
      id: 3,
      title: 'Restaurante típico',
      subtitle: 'Ideal para descubrir gastronomía local.',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5',
      category: 'Gastronomía',
      date: 'Hoy abierto',
      location: 'Equipetrol',
      routeBase: '/lugares',
      reason: 'Cerca de tu ubicación'
    },
    {
      id: 2,
      title: 'Museo de Arte',
      subtitle: 'Exposiciones y cultura local.',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262',
      category: 'Cultura',
      date: 'Lun - Sáb',
      location: 'Casco viejo',
      routeBase: '/lugares',
      reason: 'Coincide con tus intereses'
    }
  ];
}