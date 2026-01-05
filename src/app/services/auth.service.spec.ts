import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should login with correct credentials', (done) => {
    service.login('user@example.com', 'password123', false).subscribe(success => {
      expect(success).toBeTrue();
      done();
    });
  });

  it('should fail with incorrect credentials', (done) => {
    service.login('x', 'y', false).subscribe(success => {
      expect(success).toBeFalse();
      done();
    });
  });
});