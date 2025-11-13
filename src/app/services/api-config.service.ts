import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiConfigService {
  // Change this to match your backend URL
  // Common ports: 5000, 5001, 7000, 7001, 8080
  private baseUrl = 'http://localhost:5000/api';

  getBaseUrl(): string {
    return this.baseUrl;
  }

  getAuthUrl(): string {
    return `${this.baseUrl}/auth`;
  }

  getUserUrl(): string {
    return `${this.baseUrl}/user`;
  }

  // Test if backend is reachable
  async testConnection(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl.replace('/api', '')}/health`, {
        method: 'GET',
        mode: 'cors'
      });
      return response.ok;
    } catch (error) {
      console.error('Backend connection test failed:', error);
      return false;
    }
  }
}

