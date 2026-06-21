import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, map } from 'rxjs';

import { environment } from '../../../environments/environment';
import { AuthPayload, AuthResponse, LoginRequest, RegisterRequest } from '../models/auth.model';
import { User } from '../models/user.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/auth`;

  currentUser = signal<User | null>(null);

  constructor(private http: HttpClient) {
    const storedUser = localStorage.getItem('tucapp_user');

    if (storedUser) {
      this.currentUser.set(JSON.parse(storedUser));
    }
  }

  login(payload: LoginRequest) {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, payload).pipe(
      map(response => response.data),
      tap(auth => this.saveSession(auth))
    );
  }

  register(payload: RegisterRequest) {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, payload).pipe(
      map(response => response.data),
      tap(auth => this.saveSession(auth))
    );
  }

  logout() {
    return this.http.post<ApiResponse<null>>(`${this.apiUrl}/logout`, {}).pipe(
      tap(() => this.clearSession())
    );
  }

  me() {
    return this.http.get<ApiResponse<{ user: User }>>(`${this.apiUrl}/me`).pipe(
      map(response => response.data.user),
      tap(user => {
        this.currentUser.set(user);
        localStorage.setItem('tucapp_user', JSON.stringify(user));
      })
    );
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('tucapp_token');
  }

  private saveSession(auth: AuthPayload): void {
    localStorage.setItem('tucapp_token', auth.token);
    localStorage.setItem('tucapp_user', JSON.stringify(auth.user));
    this.currentUser.set(auth.user);
  }

  private clearSession(): void {
    localStorage.removeItem('tucapp_token');
    localStorage.removeItem('tucapp_user');
    this.currentUser.set(null);
  }
}