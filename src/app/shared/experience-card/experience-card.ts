import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-experience-card',
  imports: [RouterLink, MatIconModule],
  templateUrl: './experience-card.html',
  styleUrl: './experience-card.scss'
})
export class ExperienceCard {
  @Input() id = 0;
  @Input() title = '';
  @Input() subtitle = '';
  @Input() image = '';
  @Input() category = '';
  @Input() date = '';
  @Input() location = '';
  @Input() routeBase = '/eventos';
}