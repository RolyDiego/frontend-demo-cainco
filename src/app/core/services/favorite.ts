import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Favorite, FavoriteRequest, FavoriteType } from '../models/favorite.model';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  private readonly apiUrl = `${environment.apiUrl}/favorites`;

  constructor(private http: HttpClient) {}

  getFavorites() {
    return this.http.get<Favorite[]>(this.apiUrl);
  }

  addFavorite(payload: FavoriteRequest) {
    return this.http.post<Favorite>(this.apiUrl, payload);
  }

  removeFavorite(id: number | string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  togglePin(id: number | string) {
    return this.http.post(`${this.apiUrl}/${id}/toggle-pin`, {});
  }

  updateNotes(id: number | string, notes: string) {
    return this.http.put(`${this.apiUrl}/${id}/notes`, { notes });
  }

  checkFavorite(favoritableId: number, favoritableType: FavoriteType) {
    const params = new HttpParams()
      .set('favoritable_id', favoritableId)
      .set('favoritable_type', favoritableType);

    return this.http.get<{ is_favorite: boolean; favorite_id?: number }>(
      `${this.apiUrl}/check`,
      { params }
    );
  }
}