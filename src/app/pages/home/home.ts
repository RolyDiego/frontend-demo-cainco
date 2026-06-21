import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { ExperienceCard } from '../../shared/experience-card/experience-card';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule,
    ExperienceCard
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  categories = [
    { name: 'Eventos', icon: 'event', route: '/eventos' },
    { name: 'Gastronomía', icon: 'restaurant', route: '/lugares/6' },
    { name: 'Turismo', icon: 'travel_explore', route: '/lugares/1' },
    { name: 'Arte y Cultura', icon: 'theater_comedy', route: '/eventos/4' },
    { name: 'Mapa', icon: 'map', route: '/mapa' }
  ];

  featuredEvents = [
    {
      id: 1,
      title: 'Concierto en vivo',
      subtitle: 'Música, luces y cultura urbana',
      image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4',
      category: 'Evento',
      date: 'Hoy • 20:00',
      location: 'Plaza 24 de Septiembre'
    },
    {
      id: 2,
      title: 'Obra de teatro',
      subtitle: 'Una noche de arte escénico',
      image: 'https://images.unsplash.com/photo-1503095396549-807759245b35',
      category: 'Arte',
      date: 'Mañana • 19:30',
      location: 'Centro Cultural CAINCO'
    },
    {
      id: 3,
      title: 'Feria gastronómica',
      subtitle: 'Sabores típicos cruceños',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1',
      category: 'Gastro',
      date: 'Fin de semana',
      location: 'Parque El Arenal'
    },
    {
      id: 4,
      title: 'Festival cultural',
      subtitle: 'Música, danza y tradición',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30',
      category: 'Cultura',
      date: 'Sábado • 18:00',
      location: 'Campo Ferial'
    }
  ];

  places = [
    {
      id: 1,
      title: 'Plaza 24 de Septiembre',
      subtitle: 'El corazón histórico de Santa Cruz',
      image: '/images/plaza.jpg',
      category: 'Lugar',
      date: 'Abierto todo el día',
      location: 'Centro'
    },
    {
      id: 2,
      title: 'Museo de Arte',
      subtitle: 'Exposiciones y cultura local',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262',
      category: 'Cultura',
      date: 'Lun - Sáb',
      location: 'Casco viejo'
    },
    {
      id: 3,
      title: 'Restaurante típico',
      subtitle: 'Comida camba y sabores locales',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5',
      category: 'Gastronomía',
      date: 'Hoy abierto',
      location: 'Equipetrol'
    },
    {
      id: 4,
      title: 'Ruta turística urbana',
      subtitle: 'Descubre rincones escondidos',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
      category: 'Turismo',
      date: 'Domingo • 09:00',
      location: 'Santa Cruz'
    }
  ];
}