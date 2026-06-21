import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

import { RatingStars } from '../rating-stars/rating-stars';

export interface ReviewItem {
  id: number;
  userName: string;
  avatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
}

@Component({
  selector: 'app-review-list',
  imports: [
    DatePipe,
    MatIconModule,
    RatingStars
  ],
  templateUrl: './review-list.html',
  styleUrl: './review-list.scss'
})
export class ReviewList {
  @Input() reviews: ReviewItem[] = [];
}