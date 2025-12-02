import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs/operators';
import { LoginResponse } from '../types/login-response.type';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  baseApiURL: string = 'http://localhost:8080';

  constructor(private httpClient: HttpClient) {}

  login(email: string, password: string) {
    return this.httpClient
      .post<LoginResponse>(`${this.baseApiURL}/auth/login`, { email, password })
      .pipe(
        tap((value: LoginResponse) => {
          sessionStorage.setItem('auth-token', value.token);
          sessionStorage.setItem('username', value.name);
          this.redirectToHome();
        })
      );
  }
  redirectToHome(): void {
    window.location.href = '/';
  }

  signup(
    email: string,
    password: string,
    name: string,
    confirmPassword: string
  ) {
    return this.httpClient
      .post<LoginResponse>(`${this.baseApiURL}/auth/register`, {
        email,
        password,
        name,
      })
      .pipe(
        tap((value: LoginResponse) => {
          sessionStorage.setItem('auth-token', value.token);
          sessionStorage.setItem('username', value.name);
          this.redirectToHome();
        })
      );
  }
}
