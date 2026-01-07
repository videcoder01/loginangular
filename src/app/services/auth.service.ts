import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap, map, catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _isLogged$ = new BehaviorSubject<boolean>(false);

  constructor(private http: HttpClient) {}

  get isLogged$(): Observable<boolean> {
    return this._isLogged$.asObservable();
  }

  login(email: string, password: string, remember: boolean): Observable<boolean> {
    return this.http.post<any>('/auth/login', { email, password }).pipe(
      tap(response => {
        this._isLogged$.next(true);
        // Si el backend devuelve un token, lo guardamos
        if (response && response.token) {
          localStorage.setItem('token', response.token);
        }
      }),
      map(() => true),
      catchError(() => {
        this._isLogged$.next(false);
        return of(false);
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
