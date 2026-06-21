import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Event } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private readonly apiUrl = `${environment.apiUrl}/events`;

  constructor(private http: HttpClient) {}

  getEvents(filters?: {
    category_id?: number;
    city?: string;
    featured?: boolean;
  }) {
    let params = new HttpParams();

    Object.entries(filters || {}).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    });

    return this.http.get<Event[]>(this.apiUrl, { params });
  }

  getEventById(id: number | string) {
    return this.http.get<Event>(`${this.apiUrl}/${id}`);
  }

  getUpcomingEvents() {
    return this.http.get<Event[]>(`${this.apiUrl}/upcoming`);
  }
}