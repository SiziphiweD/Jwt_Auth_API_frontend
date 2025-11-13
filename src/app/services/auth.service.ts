import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { User } from '../models/user.model';
import { ApiConfigService } from './api-config.service';

interface LoginResponse {
  token: string;
  user?: User;
  email?: string;
  id?: number;
  firstName?: string;
  lastName?: string;
}

interface RegisterResponse {
  message?: string;
  token?: string;
  user?: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  private apiUrl: string;

  constructor(
    private http: HttpClient,
    private apiConfig: ApiConfigService
  ) {
    this.apiUrl = this.apiConfig.getBaseUrl();
    console.log('AuthService initialized with API URL:', this.apiUrl);
    // Check for stored user on service initialization
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        this.currentUserSubject.next(user);
      } catch (error) {
        // Invalid stored data, clear it
        localStorage.removeItem('currentUser');
      }
    }
  }

  login(email: string, password: string): Observable<boolean> {
    const loginUrl = `${this.apiUrl}/auth/login`;
    console.log('Attempting login to:', loginUrl);
    console.log('Login payload:', { email, password: '***' });
    
    return this.http.post<LoginResponse>(loginUrl, { email, password })
      .pipe(
        tap(response => console.log('Login response:', response)),
        map(response => {
          if (response && response.token) {
            // Build user object from response
            const user: User = {
              id: response.id || response.user?.id,
              email: response.email || response.user?.email || email,
              firstName: response.firstName || response.user?.firstName,
              lastName: response.lastName || response.user?.lastName,
              name: response.user?.name || `${response.firstName || ''} ${response.lastName || ''}`.trim() || email.split('@')[0],
              token: response.token
            };
            
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.currentUserSubject.next(user);
            return true;
          }
          return false;
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('Login error details:', {
            status: error.status,
            statusText: error.statusText,
            error: error.error,
            message: error.message,
            url: error.url
          });
          if (error.status === 0) {
            console.error('CORS or connection issue. Check:');
            console.error('1. Is the backend running?');
            console.error('2. Is the backend URL correct? Current:', this.apiUrl);
            console.error('3. Does CORS allow http://localhost:4200?');
          }
          return throwError(() => error);
        })
      );
  }

  register(email: string, password: string): Observable<boolean> {
    const registerUrl = `${this.apiUrl}/auth/register`;
    console.log('Attempting registration to:', registerUrl);
    console.log('Register payload:', { email, password: '***' });
    
    return this.http.post<RegisterResponse>(registerUrl, { email, password })
      .pipe(
        tap(response => console.log('Register response:', response)),
        map(response => {
          // Registration might return token or just success message
          if (response.token) {
            const user: User = {
              id: response.user?.id,
              email: email,
              firstName: response.user?.firstName,
              lastName: response.user?.lastName,
              name: response.user?.name || email.split('@')[0],
              token: response.token
            };
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.currentUserSubject.next(user);
            return true;
          }
          // If no token, registration was successful but user needs to login
          return true;
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('Registration error details:', {
            status: error.status,
            statusText: error.statusText,
            error: error.error,
            message: error.message,
            url: error.url
          });
          if (error.status === 0) {
            console.error('CORS or connection issue. Check:');
            console.error('1. Is the backend running?');
            console.error('2. Is the backend URL correct? Current:', this.apiUrl);
            console.error('3. Does CORS allow http://localhost:4200?');
          }
          return throwError(() => error);
        })
      );
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }
}

