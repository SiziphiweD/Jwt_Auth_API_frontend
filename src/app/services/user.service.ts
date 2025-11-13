import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateUserDto, UpdateUserDto, UserListItem } from '../models/user.model';
import { AuthService } from './auth.service';
import { ApiConfigService } from './api-config.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl: string;

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private apiConfig: ApiConfigService
  ) {
    this.apiUrl = this.apiConfig.getUserUrl();
    console.log('UserService initialized with API URL:', this.apiUrl);
  }

  // Headers are now automatically added by the auth interceptor
  // Keeping this method for backward compatibility, but it's no longer needed
  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json'
    });
  }

  /**
   * Create a new user
   */
  createUser(dto: CreateUserDto): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      `${this.apiUrl}/create`,
      dto,
      { headers: this.getHeaders() }
    );
  }

  /**
   * Update a user
   */
  updateUser(id: number, dto: UpdateUserDto): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(
      `${this.apiUrl}/${id}`,
      dto,
      { headers: this.getHeaders() }
    );
  }

  /**
   * Get all users
   */
  getAllUsers(): Observable<UserListItem[]> {
    return this.http.get<UserListItem[]>(
      `${this.apiUrl}`,
      { headers: this.getHeaders() }
    );
  }

  /**
   * Get users created by the logged-in user
   */
  getMyUsers(): Observable<UserListItem[]> {
    return this.http.get<UserListItem[]>(
      `${this.apiUrl}/myusers`,
      { headers: this.getHeaders() }
    );
  }

  /**
   * Get a single user by ID
   */
  getUser(id: number): Observable<UserListItem> {
    return this.http.get<UserListItem>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }

  /**
   * Delete a user
   */
  deleteUser(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }
}

