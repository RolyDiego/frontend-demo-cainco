import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-publish-event',
  imports: [FormsModule, MatButtonModule, MatIconModule],
  templateUrl: './publish-event.html',
  styleUrl: './publish-event.scss'
})
export class PublishEvent {
  title = '';
  category = 'Cultura';
  date = '';
  location = '';
  description = '';

  publish() {
    console.log('Evento demo:', {
      title: this.title,
      category: this.category,
      date: this.date,
      location: this.location,
      description: this.description
    });
  }
}