import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { UserPreference } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class PreferenceService {
  private readonly apiUrl = `${environment.apiUrl}/preferences`;

  constructor(private http: HttpClient) {}

  getPreferences() {
    return this.http.get<UserPreference>(this.apiUrl);
  }

  updatePreferences(payload: Partial<UserPreference>) {
    return this.http.put<UserPreference>(this.apiUrl, payload);
  }
}