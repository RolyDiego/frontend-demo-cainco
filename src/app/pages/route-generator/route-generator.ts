import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-route-generator',
  imports: [FormsModule, MatButtonModule, MatIconModule],
  templateUrl: './route-generator.html',
  styleUrl: './route-generator.scss'
})
export class RouteGenerator {
  hours = 4;
  budget = 100;
  transport = 'auto';

  generatedRoute = [
    {
      order: 1,
      title: 'Plaza 24 de Septiembre',
      category: 'Turismo',
      time: '45 min',
      location: 'Centro'
    },
    {
      order: 2,
      title: 'Museo de Arte',
      category: 'Cultura',
      time: '1 h',
      location: 'Casco viejo'
    },
    {
      order: 3,
      title: 'Restaurante típico',
      category: 'Gastronomía',
      time: '1 h 30 min',
      location: 'Equipetrol'
    }
  ];

  generateRoute() {
    console.log('Ruta demo:', {
      hours: this.hours,
      budget: this.budget,
      transport: this.transport
    });
  }
}