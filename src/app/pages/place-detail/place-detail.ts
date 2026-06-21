import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { RatingStars } from '../../shared/rating-stars/rating-stars';
import { ReviewItem, ReviewList } from '../../shared/review-list/review-list';
import { FavoriteButton } from '../../shared/favorite-button/favorite-button';

@Component({
  selector: 'app-place-detail',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule,
    RatingStars,
    ReviewList,
    FavoriteButton
  ],
  templateUrl: './place-detail.html',
  styleUrl: './place-detail.scss'
})
export class PlaceDetail {
  places = [
    {
      id: 1,
      title: 'Plaza 24 de Septiembre',
      category: 'Turismo',
      image: '/images/plaza.jpg',
      address: 'Centro histórico, Santa Cruz de la Sierra',
      schedule: 'Abierto todo el día',
      price: 'Ingreso libre',
      rating: 4.8,
      reviewsCount: 128,
      phone: '+591 70000000',
      description:
        'La Plaza 24 de Septiembre es el corazón histórico de Santa Cruz de la Sierra. Es un punto ideal para caminar, tomar fotografías, visitar cafés cercanos y conocer el ambiente urbano cruceño.'
    },
    {
      id: 2,
      title: 'Manzana Uno',
      category: 'Arte y Cultura',
      image: '/images/manzana-uno.jpg',
      address: 'Plaza 24 de Septiembre, Santa Cruz',
      schedule: '09:00 - 21:00',
      price: 'Ingreso libre',
      rating: 4.8,
      reviewsCount: 143,
      phone: '+591 70000002',
      description:
        'Manzana Uno es uno de los espacios culturales más importantes de Santa Cruz. Alberga exposiciones de arte, fotografía, actividades culturales y eventos abiertos al público durante todo el año.'
    },
    {
      id: 3,
      title: 'Biocentro Güembé',
      category: 'Naturaleza',
      image: '/images/guembe.jpg',
      address: 'Zona norte, Santa Cruz de la Sierra',
      schedule: '09:00 - 18:00',
      price: 'Desde Bs. 80',
      rating: 4.9,
      reviewsCount: 210,
      phone: '+591 70000003',
      description:
        'Biocentro Güembé es un complejo turístico natural con piscinas, mariposario, senderos, áreas verdes y espacios familiares. Es una de las experiencias naturales más conocidas de Santa Cruz.'
    },
    {
      id: 4,
      title: 'Ventura Mall',
      category: 'Compras',
      image: '/images/ventura.jpeg',
      address: '4to anillo, zona Equipetrol',
      schedule: '10:00 - 22:00',
      price: 'Ingreso libre',
      rating: 4.6,
      reviewsCount: 190,
      phone: '+591 70000004',
      description:
        'Ventura Mall es uno de los centros comerciales más grandes y modernos de Santa Cruz. Ofrece tiendas, restaurantes, entretenimiento, cine y espacios para compartir en familia.'
    },
    {
      id: 5,
      title: 'Parque Urbano',
      category: 'Familia',
      image: '/images/parque-urbano.jpg',
      address: 'Segundo anillo, Santa Cruz de la Sierra',
      schedule: 'Abierto todo el día',
      price: 'Ingreso libre',
      rating: 4.6,
      reviewsCount: 140,
      phone: '+591 70000005',
      description:
        'El Parque Urbano es un espacio abierto para caminar, correr, pasear en familia y disfrutar actividades recreativas al aire libre dentro de la ciudad.'
    },
    {
      id: 6,
      title: 'Casa del Camba',
      category: 'Gastronomía',
      image: '/images/casa-del-camba.jpg',
      address: 'Av. Cristóbal de Mendoza, Santa Cruz',
      schedule: '11:00 - 23:00',
      price: 'Desde Bs. 60',
      rating: 4.8,
      reviewsCount: 420,
      phone: '+591 3 3422424',
      description:
        'Casa del Camba es uno de los restaurantes más emblemáticos de Santa Cruz. Ofrece comida típica camba, música tradicional y una experiencia auténtica para visitantes nacionales y extranjeros.'
    },
    {
      id: 7,
      title: 'Casa Melchor Pinto',
      category: 'Arte y Cultura',
      image: '/images/melchor-pinto.jpeg',
      address: 'Calle Sucre, Centro histórico',
      schedule: '09:00 - 21:00',
      price: 'Ingreso libre',
      rating: 4.7,
      reviewsCount: 88,
      phone: '+591 70000007',
      description:
        'Casa Melchor Pinto es un espacio cultural ubicado en una casona histórica restaurada. Reúne arte, exposiciones, cafetería, actividades culturales y memoria urbana cruceña.'
    },
    {
      id: 8,
      title: 'Jardín Botánico',
      category: 'Naturaleza',
      image: '/images/jardin-botanico.jpg',
      address: 'Zona este, Santa Cruz de la Sierra',
      schedule: '08:00 - 17:00',
      price: 'Desde Bs. 10',
      rating: 4.5,
      reviewsCount: 75,
      phone: '+591 70000008',
      description:
        'El Jardín Botánico de Santa Cruz permite recorrer senderos naturales, observar biodiversidad local y disfrutar un ambiente tranquilo para conectar con la naturaleza.'
    }
  ];

  place = this.places[0];

  reviews: ReviewItem[] = [
    {
      id: 1,
      userName: 'María Fernanda',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
      rating: 5,
      title: 'Muy buena experiencia',
      comment: 'Un lugar recomendado para visitar y disfrutar Santa Cruz.',
      date: '2026-05-12'
    },
    {
      id: 2,
      userName: 'Carlos Rojas',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
      rating: 4,
      title: 'Buen lugar',
      comment: 'Me gustó bastante, tiene buen ambiente y ubicación.',
      date: '2026-05-18'
    }
  ];

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.place = this.places.find(item => item.id === id) || this.places[0];
  }
}