import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { UserProfile } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private readonly apiUrl = `${environment.apiUrl}/profile`;

  constructor(private http: HttpClient) {}

  getProfile() {
    return this.http.get<UserProfile>(this.apiUrl);
  }

  updateProfile(payload: Partial<UserProfile>) {
    return this.http.put<UserProfile>(this.apiUrl, payload);
  }
}