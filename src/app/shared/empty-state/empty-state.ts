import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-empty-state',
  imports: [MatIconModule, RouterLink, MatButtonModule],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.scss'
})
export class EmptyState {
  @Input() icon = 'info';
  @Input() title = 'Sin resultados';
  @Input() message = 'No encontramos información para mostrar.';
  @Input() actionLabel = '';
  @Input() actionRoute = '/';
}