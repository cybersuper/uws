// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { UserDTO } from '../interfaces/user';
import { LoginRequest } from '../interfaces/login-request';
import { LoginResponse } from '../interfaces/login-response';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:8080/api/auth';
  
  public isAuthenticated$ = new BehaviorSubject<boolean>(this.hasToken());
  public currentUser$ = new BehaviorSubject<UserDTO | null>(this.getCurrentUserFromStorage());

  constructor(private http: HttpClient) { }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  private getCurrentUserFromStorage(): UserDTO | null {
    const userString = localStorage.getItem('currentUser');
    return userString ? JSON.parse(userString) : null;
  }

  register(userData: UserDTO): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData, { responseType: 'text' });
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('currentUser', JSON.stringify({
          id: response.id,
          firstName: response.firstName,
          lastName: response.lastName,
          email: response.email,
          role: response.role,
        }));
        this.isAuthenticated$.next(true);
        
        // Correctly map the LoginResponse to a UserDTO object
        this.currentUser$.next({
          id: response.id,
          firstName: response.firstName,
          lastName: response.lastName,
          email: response.email,
          role: response.role,
          address: undefined,
          phoneNumber: undefined,
          password: undefined, // Corrected: This property is not in the LoginResponse
          cart: undefined,
        });
      })
    );
  }

  public logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    this.isAuthenticated$.next(false);
    this.currentUser$.next(null);
  }

  public getToken(): string | null {
    return localStorage.getItem('token');
  }
}