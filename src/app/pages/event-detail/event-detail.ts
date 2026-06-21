import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { FavoriteButton } from '../../shared/favorite-button/favorite-button';

@Component({
  selector: 'app-event-detail',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule,
    FavoriteButton
  ],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.scss'
})
export class EventDetail {
  events = [
    {
      id: 1,
      title: 'Festival Cultural Santa Cruz',
      category: 'Cultura',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30',
      date: 'Sábado 25 de mayo',
      time: '18:00 - 23:00',
      location: 'Campo Ferial, Santa Cruz',
      price: 'Desde Bs. 30',
      organizer: 'Colectivo Cultural Cruceño',
      description: 'Una experiencia cultural para disfrutar música en vivo, gastronomía local, arte urbano, danza y tradición.'
    },
    {
      id: 2,
      title: 'Concierto en vivo',
      category: 'Música',
      image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4',
      date: 'Hoy',
      time: '20:00 - 23:30',
      location: 'Plaza 24 de Septiembre',
      price: 'Ingreso libre',
      organizer: 'Tucapp Eventos',
      description: 'Una noche llena de música urbana, luces, artistas locales y ambiente cruceño.'
    },
    {
      id: 3,
      title: 'Feria Gastronómica',
      category: 'Gastronomía',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1',
      date: 'Domingo',
      time: '11:00 - 18:00',
      location: 'Parque El Arenal',
      price: 'Ingreso libre',
      organizer: 'Emprendedores Gastronómicos',
      description: 'Sabores típicos, comida local, emprendimientos y experiencias culinarias para toda la familia.'
    },
    {
      id: 4,
      title: 'Obra de Teatro',
      category: 'Arte',
      image: 'https://images.unsplash.com/photo-1503095396549-807759245b35',
      date: 'Mañana',
      time: '19:30 - 21:00',
      location: 'Centro Cultural CAINCO',
      price: 'Bs. 40',
      organizer: 'Compañía de Teatro Santa Cruz',
      description: 'Una puesta en escena artística para disfrutar teatro local con una propuesta moderna y familiar.'
    },
    {
      id: 5,
      title: 'Expo Emprendedores',
      category: 'Emprende',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72',
      date: 'Viernes',
      time: '16:00 - 22:00',
      location: 'Fexpocruz',
      price: 'Bs. 20',
      organizer: 'Red de Emprendedores',
      description: 'Evento de networking, innovación, productos locales y oportunidades para emprendedores.'
    },
    {
      id: 6,
      title: 'Noche de Jazz',
      category: 'Música',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819',
      date: 'Jueves',
      time: '21:00 - 00:00',
      location: 'Equipetrol',
      price: 'Desde Bs. 50',
      organizer: 'Jazz Club Santa Cruz',
      description: 'Música en vivo en ambiente íntimo con artistas locales y repertorio clásico contemporáneo.'
    },
    {
      id: 7,
      title: 'Cine al aire libre',
      category: 'Familia',
      image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba',
      date: 'Sábado',
      time: '19:00 - 21:30',
      location: 'Parque Urbano',
      price: 'Ingreso libre',
      organizer: 'Cultura Municipal',
      description: 'Película familiar bajo las estrellas, ideal para compartir con amigos y familia.'
    },
    {
      id: 8,
      title: 'Torneo barrial',
      category: 'Deportes',
      image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d',
      date: 'Domingo',
      time: '08:00 - 14:00',
      location: 'Cancha Municipal',
      price: 'Ingreso libre',
      organizer: 'Liga Barrial',
      description: 'Fútbol, comunidad y entretenimiento deportivo en una jornada barrial.'
    }
  ];

  event = this.events[0];

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.event = this.events.find(item => item.id === id) || this.events[0];
  }
}