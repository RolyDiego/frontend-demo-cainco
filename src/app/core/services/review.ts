import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Review, ReviewRequest } from '../models/review.model';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private readonly apiUrl = `${environment.apiUrl}/reviews`;

  constructor(private http: HttpClient) {}

  getPlaceReviews(placeId: number | string) {
    return this.http.get<Review[]>(`${this.apiUrl}/place/${placeId}`);
  }

  getUserReviews() {
    return this.http.get<Review[]>(`${this.apiUrl}/user`);
  }

  createReview(payload: ReviewRequest) {
    return this.http.post<Review>(this.apiUrl, payload);
  }

  updateReview(id: number | string, payload: Partial<ReviewRequest>) {
    return this.http.put<Review>(`${this.apiUrl}/${id}`, payload);
  }

  deleteReview(id: number | string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  markHelpful(id: number | string) {
    return this.http.post(`${this.apiUrl}/${id}/helpful`, {});
  }

  report(id: number | string, reason?: string) {
    return this.http.post(`${this.apiUrl}/${id}/report`, { reason });
  }
}