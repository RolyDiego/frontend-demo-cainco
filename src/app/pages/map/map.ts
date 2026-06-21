import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-map',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './map.html',
  styleUrl: './map.scss'
})
export class Map {
  places = [
    {
      id: 1,
      title: 'Plaza 24 de Septiembre',
      category: 'Turismo',
      location: 'Centro',
      routeBase: '/lugares'
    },
    {
      id: 2,
      title: 'Festival Cultural',
      category: 'Evento',
      location: 'Campo Ferial',
      routeBase: '/eventos'
    },
    {
      id: 3,
      title: 'Restaurante típico',
      category: 'Gastronomía',
      location: 'Equipetrol',
      routeBase: '/lugares'
    }
  ];

  selected = this.places[0];

  selectPlace(place: any) {
    this.selected = place;
  }
}