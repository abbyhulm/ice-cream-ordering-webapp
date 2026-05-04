import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  loading = false;

  onLogin(): void {
    if (!this.email || !this.password) {
      alert('Please enter email and password');
      return;
    }

    this.loading = true;

    this.authService.login(this.email, this.password).subscribe({
      next: (response: any) => {
        this.loading = false;
        console.log('Login success:', response);
        localStorage.setItem('auth_token', response?.token ?? 'true');
        localStorage.setItem('user_role', response?.role ?? 'customer');
        localStorage.setItem('user_name', response?.name ?? 'User');
        localStorage.setItem('user_email', response?.email ?? this.email);
        this.router.navigate(['/home']);
      },
      error: (error: unknown) => {
        this.loading = false;
        console.error('Login failed:', error);
        alert('Login failed. Please check your email and password.');
      },
    });
  }
}
