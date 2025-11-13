import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { ApiConfigService } from '../services/api-config.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const apiConfig = inject(ApiConfigService);
  const currentUser = authService.getCurrentUser();
  
  // Don't add token to login/register endpoints
  const isAuthEndpoint = req.url.includes('/auth/login') || req.url.includes('/auth/register');
  
  // Get base URL from config
  const baseUrl = apiConfig.getBaseUrl().replace('/api', '');
  
  // Only add token to authenticated requests going to our API
  if (currentUser?.token && req.url.startsWith(baseUrl) && !isAuthEndpoint) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${currentUser.token}`
      }
    });
    console.log('Adding JWT token to request:', req.url);
    return next(clonedReq);
  }
  
  return next(req);
};

