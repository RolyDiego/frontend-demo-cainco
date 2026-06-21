import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { ExperienceCard } from '../../shared/experience-card/experience-card';

@Component({
  selector: 'app-places',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule,
    ExperienceCard
  ],
  templateUrl: './places.html',
  styleUrl: './places.scss'
})
export class Places {
  categories = [
    { name: 'Todos', route: '/lugares' },
    { name: 'Turismo', route: '/lugares/1' },
    { name: 'Gastronomía', route: '/lugares/6' },
    { name: 'Naturaleza', route: '/lugares/3' },
    { name: 'Cultura', route: '/lugares/2' },
    { name: 'Compras', route: '/lugares/4' },
    { name: 'Familia', route: '/lugares/5' }
  ];

  featuredPlaces = [
    {
      id: 1,
      title: 'Plaza 24 de Septiembre',
      subtitle: 'El corazón histórico de Santa Cruz.',
      image: '/images/plaza.jpg',
      category: 'Turismo',
      date: 'Abierto todo el día',
      location: 'Centro'
    },
    {
      id: 2,
      title: 'Manzana Uno',
      subtitle: 'Centro de arte, fotografía y cultura.',
      image: '/images/manzana-uno.jpg',
      category: 'Arte y Cultura',
      date: 'Mar - Dom',
      location: 'Centro'
    },
    {
      id: 3,
      title: 'Biocentro Güembé',
      subtitle: 'Naturaleza, piscinas y fauna tropical.',
      image: '/images/guembe.jpg',
      category: 'Naturaleza',
      date: 'Mar - Dom',
      location: 'Zona norte'
    },
    {
      id: 6,
      title: 'Casa del Camba',
      subtitle: 'Comida típica camba y experiencia tradicional.',
      image: '/images/casa-del-camba.jpg',
      category: 'Gastronomía',
      date: 'Hoy abierto',
      location: 'Av. Cristóbal de Mendoza'
    }
  ];

  allPlaces = [
    ...this.featuredPlaces,
    {
      id: 4,
      title: 'Ventura Mall',
      subtitle: 'Compras, entretenimiento y gastronomía.',
      image: '/images/ventura.jpeg',
      category: 'Compras',
      date: 'Hoy abierto',
      location: '4to anillo'
    },
    {
      id: 5,
      title: 'Parque Urbano',
      subtitle: 'Ideal para caminar, correr y pasear.',
      image: '/images/parque-urbano.jpg',
      category: 'Familia',
      date: 'Abierto todo el día',
      location: 'Segundo anillo'
    },
    {
      id: 7,
      title: 'Casa Melchor Pinto',
      subtitle: 'Arte, historia y cultura cruceña.',
      image: '/images/melchor-pinto.jpeg',
      category: 'Arte y Cultura',
      date: 'Lun - Sáb',
      location: 'Centro'
    },
    {
      id: 8,
      title: 'Jardín Botánico',
      subtitle: 'Naturaleza, senderos y biodiversidad.',
      image: '/images/jardin-botanico.jpg',
      category: 'Naturaleza',
      date: 'Mar - Dom',
      location: 'Zona este'
    }
  ];
}