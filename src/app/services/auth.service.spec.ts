import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return false when not authenticated', () => {
    service.logout();
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('should login successfully', (done) => {
    service.login('test@example.com', 'password').subscribe(result => {
      expect(result).toBeTrue();
      expect(service.isAuthenticated()).toBeTrue();
      done();
    });
  });

  it('should logout successfully', () => {
    service.login('test@example.com', 'password').subscribe(() => {
      service.logout();
      expect(service.isAuthenticated()).toBeFalse();
    });
  });
});

