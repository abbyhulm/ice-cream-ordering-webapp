import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

interface LocalUser {
  name: string;
  email: string;
  password: string;
  role: 'customer' | 'admin';
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/api/auth';
  private localUsersKey = 'local_users';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http
      .post(`${this.apiUrl}/login`, {
        email,
        password,
      })
      .pipe(catchError(() => this.loginLocal(email, password)));
  }

  register(name: string, email: string, password: string): Observable<any> {
    return this.http
      .post(`${this.apiUrl}/register`, {
        name,
        email,
        password,
      })
      .pipe(catchError(() => this.registerLocal(name, email, password)));
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_role');
  }

  private loginLocal(email: string, password: string): Observable<any> {
    this.ensureLocalSeedUsers();

    const normalizedEmail = email.trim().toLowerCase();
    const user = this.getLocalUsers().find(
      (candidate) =>
        candidate.email.toLowerCase() === normalizedEmail && candidate.password === password,
    );

    if (!user) {
      return throwError(() => new Error('Invalid email or password'));
    }

    return of({
      token: `local-${Date.now()}`,
      role: user.role,
      name: user.name,
      source: 'local',
    });
  }

  private registerLocal(name: string, email: string, password: string): Observable<any> {
    this.ensureLocalSeedUsers();

    const users = this.getLocalUsers();
    const normalizedEmail = email.trim().toLowerCase();

    const alreadyExists = users.some(
      (candidate) => candidate.email.toLowerCase() === normalizedEmail,
    );

    if (alreadyExists) {
      return throwError(() => new Error('An account with this email already exists'));
    }

    users.push({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'customer',
    });

    this.setLocalUsers(users);

    return of({
      message: 'Account created',
      role: 'customer',
      source: 'local',
    });
  }

  private ensureLocalSeedUsers(): void {
    const users = this.getLocalUsers();
    if (users.length > 0) {
      return;
    }

    // Seed demo credentials so admin access remains available offline.
    this.setLocalUsers([
      {
        name: 'Admin User',
        email: 'admin@test.com',
        password: '1234',
        role: 'admin',
      },
    ]);
  }

  private getLocalUsers(): LocalUser[] {
    try {
      const raw = localStorage.getItem(this.localUsersKey);
      if (!raw) {
        return [];
      }

      const parsed = JSON.parse(raw) as LocalUser[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private setLocalUsers(users: LocalUser[]): void {
    localStorage.setItem(this.localUsersKey, JSON.stringify(users));
  }
}
