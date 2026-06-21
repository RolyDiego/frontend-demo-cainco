import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-preferences',
  imports: [FormsModule, MatButtonModule, MatIconModule],
  templateUrl: './preferences.html',
  styleUrl: './preferences.scss'
})
export class Preferences {
  categories = [
    'Música',
    'Cultura',
    'Gastronomía',
    'Turismo',
    'Naturaleza',
    'Familia',
    'Deportes'
  ];

  selectedCategories = ['Cultura', 'Gastronomía'];

  budget = 'medio';
  distance = 5;
  transport = 'auto';

  toggleCategory(category: string) {
    if (this.selectedCategories.includes(category)) {
      this.selectedCategories = this.selectedCategories.filter(item => item !== category);
      return;
    }

    this.selectedCategories = [...this.selectedCategories, category];
  }

  isSelected(category: string) {
    return this.selectedCategories.includes(category);
  }

  save() {
    console.log('Preferencias demo:', {
      categories: this.selectedCategories,
      budget: this.budget,
      distance: this.distance,
      transport: this.transport
    });
  }
}