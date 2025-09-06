import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { UserDTO } from '../interfaces/user';
import { LoginRequest } from '../interfaces/login-request';
import { LoginResponse } from '../interfaces/login-response';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:8080/api/auth';
  
  // Publicly exposed Observables for other components to subscribe to
  public isAuthenticated$ = new BehaviorSubject<boolean>(this.hasToken());
  public currentUser$ = new BehaviorSubject<UserDTO | null>(this.getCurrentUserFromStorage());

  constructor(private http: HttpClient) { }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  private getCurrentUserFromStorage(): UserDTO | null {
    const userString = localStorage.getItem('currentUser');
    if (userString) {
      try {
        return JSON.parse(userString) as UserDTO;
      } catch (e) {
        console.error('Error parsing user data from localStorage', e);
        return null;
      }
    }
    return null;
  }

  register(userData: UserDTO): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData, { responseType: 'text' });
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        // On successful login, save the token and user data
        localStorage.setItem('token', response.token);
        const userDto: UserDTO = {
          id: response.id,
          firstName: response.firstName,
          lastName: response.lastName,
          email: response.email,
          role: response.role,
          // Add other required fields if they exist, or set to undefined
          address: undefined,
          phoneNumber: undefined,
          password: undefined,
          cart: undefined,
        };
        localStorage.setItem('currentUser', JSON.stringify(userDto));

        // Update the BehaviorSubjects so any listening components get the new state
        this.isAuthenticated$.next(true);
        this.currentUser$.next(userDto);
      })
    );
  }

  public logout(): void {
    // Clear all authentication data from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');

    // Update the BehaviorSubjects to reflect the logged-out state
    this.isAuthenticated$.next(false);
    this.currentUser$.next(null);
  }
}
