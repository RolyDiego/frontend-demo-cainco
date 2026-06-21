import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { GenerateRouteRequest, TravelRoute } from '../models/route.model';

@Injectable({
  providedIn: 'root'
})
export class RouteService {
  private readonly apiUrl = `${environment.apiUrl}/routes`;

  constructor(private http: HttpClient) {}

  getRoutes() {
    return this.http.get<TravelRoute[]>(this.apiUrl);
  }

  getRouteById(id: number | string) {
    return this.http.get<TravelRoute>(`${this.apiUrl}/${id}`);
  }

  generateRoute(payload: GenerateRouteRequest) {
    return this.http.post<TravelRoute>(`${this.apiUrl}/generate`, payload);
  }

  createRoute(payload: Partial<TravelRoute>) {
    return this.http.post<TravelRoute>(this.apiUrl, payload);
  }

  updateRoute(id: number | string, payload: Partial<TravelRoute>) {
    return this.http.put<TravelRoute>(`${this.apiUrl}/${id}`, payload);
  }

  deleteRoute(id: number | string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}