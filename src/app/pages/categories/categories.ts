import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-categories',
  imports: [RouterLink, MatIconModule],
  templateUrl: './categories.html',
  styleUrl: './categories.scss'
})
export class Categories {
  categories = [
    {
      name: 'Eventos',
      icon: 'event',
      description: 'Conciertos, ferias y actividades.',
      route: '/eventos'
    },
    {
      name: 'Gastronomía',
      icon: 'restaurant',
      description: 'Restaurantes, cafés y sabores locales.',
      route: '/lugares/6'
    },
    {
      name: 'Turismo',
      icon: 'travel_explore',
      description: 'Rutas, plazas y lugares imperdibles.',
      route: '/lugares/1'
    },
    {
      name: 'Arte y Cultura',
      icon: 'theater_comedy',
      description: 'Museos, teatro, danza y exposiciones.',
      route: '/eventos/4'
    },
    {
      name: 'Familia',
      icon: 'family_restroom',
      description: 'Planes para disfrutar con todos.',
      route: '/lugares/5'
    },
    {
      name: 'Deportes',
      icon: 'sports_soccer',
      description: 'Torneos, partidos y actividades físicas.',
      route: '/eventos/8'
    }
  ];
}