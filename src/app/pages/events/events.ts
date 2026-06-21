import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { ExperienceCard } from '../../shared/experience-card/experience-card';

@Component({
  selector: 'app-events',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule,
    ExperienceCard
  ],
  templateUrl: './events.html',
  styleUrl: './events.scss'
})
export class Events {
  categories = [
    { name: 'Todos', route: '/eventos' },
    { name: 'Música', route: '/eventos/2' },
    { name: 'Cultura', route: '/eventos/1' },
    { name: 'Gastronomía', route: '/eventos/3' },
    { name: 'Familia', route: '/eventos/7' },
    { name: 'Deportes', route: '/eventos/8' },
  ];

  featuredEvents = [
    {
      id: 1,
      title: 'Festival Cultural Santa Cruz',
      subtitle: 'Música, arte, gastronomía y tradición local.',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30',
      category: 'Cultura',
      date: 'Sábado • 18:00',
      location: 'Campo Ferial'
    },
    {
      id: 2,
      title: 'Concierto en vivo',
      subtitle: 'Una noche llena de música urbana y luces.',
      image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4',
      category: 'Música',
      date: 'Hoy • 20:00',
      location: 'Plaza 24 de Septiembre'
    },
    {
      id: 3,
      title: 'Feria Gastronómica',
      subtitle: 'Sabores típicos y emprendimientos locales.',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1',
      category: 'Gastronomía',
      date: 'Domingo • 11:00',
      location: 'Parque El Arenal'
    },
    {
      id: 4,
      title: 'Obra de Teatro',
      subtitle: 'Una puesta en escena para toda la familia.',
      image: 'https://images.unsplash.com/photo-1503095396549-807759245b35',
      category: 'Arte',
      date: 'Mañana • 19:30',
      location: 'Centro Cultural CAINCO'
    }
  ];

  allEvents = [
    ...this.featuredEvents,
    {
      id: 5,
      title: 'Expo Emprendedores',
      subtitle: 'Productos locales, innovación y networking.',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72',
      category: 'Emprende',
      date: 'Viernes • 16:00',
      location: 'Fexpocruz'
    },
    {
      id: 6,
      title: 'Noche de Jazz',
      subtitle: 'Música en vivo en ambiente íntimo.',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819',
      category: 'Música',
      date: 'Jueves • 21:00',
      location: 'Equipetrol'
    },
    {
      id: 7,
      title: 'Cine al aire libre',
      subtitle: 'Película familiar bajo las estrellas.',
      image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba',
      category: 'Familia',
      date: 'Sábado • 19:00',
      location: 'Parque Urbano'
    },
    {
      id: 8,
      title: 'Torneo barrial',
      subtitle: 'Fútbol, comunidad y entretenimiento.',
      image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d',
      category: 'Deportes',
      date: 'Domingo • 08:00',
      location: 'Cancha Municipal'
    }
  ];
}