import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _isLogged$ = new BehaviorSubject<boolean>(false);

  get isLogged$(): Observable<boolean> {
    return this._isLogged$.asObservable();
  }

  login(email: string, password: string, remember: boolean): Observable<boolean> {
    // Simulamos llamada al servidor
    const success = email === 'user@example.com' && password === 'password123';
    return of(success).pipe(
      delay(500),
      tap(s => {
        this._isLogged$.next(s);
        if (s && remember) {
          localStorage.setItem('token', 'fake-jwt-token');
        }
      })
    );
  }

  logout() {
    this._isLogged$.next(false);
    localStorage.removeItem('token');
  }

  isLoggedSync(): boolean {
    return this._isLogged$.getValue();
  }
}
