import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private credentials: string | null = null;
  private authenticated = false;
  private role: string | null = null;

  login(username: string, password: string): void {

    this.authenticated = false;

    this.credentials = btoa(username + ':' + password);

    if (username === 'admin') {
      this.role = 'ADMIN';
    } else {
      this.role = 'USER';
    }

  }

  getCredentials(): string | null {
    return this.credentials;
  }

  markAuthenticated(): void {
    this.authenticated = this.credentials !== null;
  }

  isLoggedIn(): boolean {
    return this.authenticated;
  }

  getRole(): string | null {
    return this.role;
  }

  isAdmin(): boolean {
    return this.authenticated && this.role === 'ADMIN';
  }

  isUser(): boolean {
    return this.authenticated && this.role === 'USER';
  }

  logout(): void {

    this.credentials = null;
    this.authenticated = false;
    this.role = null;

  }

}
