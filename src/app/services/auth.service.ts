import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { access_token } from '../constant';
import { Router } from '@angular/router';
export interface AuthResponse {
  token: string;
  status: string;
  expires_in: number;
  user: {
    id: number;
    name: string;
    email: string;
  };
}
export interface LoggedInUser {
  user: {
    id: number;
    name: string;
    email: string;
  };
}
@Injectable({
  providedIn: 'root',
})
export class AuthServices {
  private router = inject(Router);
  // private loginApi = 'https://api.escuelajs.co/api/v1/auth/login'
  private loginApi = 'https://fake.jsonmockapi.com/auth/login';
  public userInfo: LoggedInUser = {
    user: {
      id: 0,
      name: '',
      email: '',
    },
  };
  constructor(private http: HttpClient) {}
  isUserLoggedIn = signal(!!localStorage.getItem(access_token));
  login(email: string, password: string) {
    this.http.post<AuthResponse>(this.loginApi, { email, password }).subscribe({
      next: (res) => {
        localStorage.setItem(access_token, res.token);
        this.router.navigate(['/dashboard']);
        this.isUserLoggedIn.set(true);
        this.userInfo.user = res.user;
      },
      error: (error) => alert('Invalid credentials'),
    });
  }
  logout() {
    localStorage.removeItem(access_token);
    this.isUserLoggedIn.set(false);
    this.router.navigate(['/login']);
    localStorage.removeItem('data');
  }
  isLoggedIn(): boolean {
    return this.isUserLoggedIn();
  }
}
