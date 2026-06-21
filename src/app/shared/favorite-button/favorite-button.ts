import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-favorite-button',
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './favorite-button.html',
  styleUrl: './favorite-button.scss'
})
export class FavoriteButton {
  @Input() isFavorite = false;

  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
  }
}