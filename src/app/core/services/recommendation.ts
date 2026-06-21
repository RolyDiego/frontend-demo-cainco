import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Recommendation } from '../models/recommendation.model';

@Injectable({
  providedIn: 'root'
})
export class RecommendationService {
  private readonly apiUrl = `${environment.apiUrl}/recommendations`;

  constructor(private http: HttpClient) {}

  getRecommendations() {
    return this.http.get<Recommendation[]>(this.apiUrl);
  }

  acceptRecommendation(id: number | string) {
    return this.http.post(`${this.apiUrl}/accept`, { recommendation_id: id });
  }

  dismissRecommendation(id: number | string) {
    return this.http.post(`${this.apiUrl}/dismiss`, { recommendation_id: id });
  }
}