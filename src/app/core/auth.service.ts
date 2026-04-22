import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:8080/api';
  constructor(private http: HttpClient) {}

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.api}/auth/login`, credentials).pipe(
      tap((res: any) => localStorage.setItem('token', res.token))
    );
  }

  register(user: any): Observable<any> {
    return this.http.post(`${this.api}/auth/register`, user);
  }

  logout(): void { localStorage.clear(); }
  getToken(): string | null { return localStorage.getItem('token'); }
  isLoggedIn(): boolean { return !!this.getToken(); }
}
