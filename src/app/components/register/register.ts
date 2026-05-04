import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private authService = inject(AuthService);
  private router = inject(Router);

  name = '';
  email = '';
  password = '';
  loading = false;

  onRegister(): void {
    if (!this.name || !this.email || !this.password) {
      alert('Please fill all fields');
      return;
    }

    this.loading = true;

    this.authService.register(this.name, this.email, this.password).subscribe({
      next: (response) => {
        console.log('Register success:', response);

        const registeredEmail = this.email;
        const registeredPassword = this.password;

        // Automatically sign in after successful signup.
        this.authService.login(registeredEmail, registeredPassword).subscribe({
          next: (loginResponse: any) => {
            this.loading = false;
            localStorage.setItem('auth_token', loginResponse?.token ?? 'true');
            localStorage.setItem('user_role', loginResponse?.role ?? 'customer');
            localStorage.setItem('user_name', loginResponse?.name ?? this.name);
            localStorage.setItem('user_email', loginResponse?.email ?? registeredEmail);
            alert('Account created and logged in successfully');
            this.name = '';
            this.email = '';
            this.password = '';
            this.router.navigate(['/home']);
          },
          error: () => {
            this.loading = false;
            alert('Account created successfully. Please log in.');
            this.name = '';
            this.email = '';
            this.password = '';
            this.router.navigate(['/login']);
          },
        });
      },
      error: (error) => {
        this.loading = false;
        console.error('Registration failed:', error);
        alert('Registration failed. Please try again with a different email.');
      },
    });
  }
}
