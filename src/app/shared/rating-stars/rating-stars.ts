import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-rating-stars',
  imports: [MatIconModule],
  templateUrl: './rating-stars.html',
  styleUrl: './rating-stars.scss'
})
export class RatingStars {
  @Input() rating = 0;
  @Input() reviewsCount = 0;

  stars = [1, 2, 3, 4, 5];

  isFilled(star: number) {
    return star <= Math.round(this.rating);
  }
}