import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { NearbyPlaceParams, Place } from '../models/place.model';

@Injectable({
  providedIn: 'root'
})
export class PlaceService {
  private readonly apiUrl = `${environment.apiUrl}/places`;

  constructor(private http: HttpClient) {}

  getPlaces(filters?: {
    category_id?: number;
    city?: string;
    latitude?: number;
    longitude?: number;
    radius_km?: number;
  }) {
    let params = new HttpParams();

    Object.entries(filters || {}).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    });

    return this.http.get<Place[]>(this.apiUrl, { params });
  }

  getPlaceById(id: number | string) {
    return this.http.get<Place>(`${this.apiUrl}/${id}`);
  }

  getNearbyPlaces(payload: NearbyPlaceParams) {
    let params = new HttpParams()
      .set('latitude', payload.latitude)
      .set('longitude', payload.longitude);

    if (payload.radius_km !== undefined) {
      params = params.set('radius_km', payload.radius_km);
    }

    if (payload.category_id !== undefined) {
      params = params.set('category_id', payload.category_id);
    }

    return this.http.get<Place[]>(`${this.apiUrl}/nearby`, { params });
  }
}