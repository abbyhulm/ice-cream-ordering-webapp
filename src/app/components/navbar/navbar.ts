import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { Observable, BehaviorSubject } from 'rxjs';

interface NavUser {
  name: string;
  email: string;
  role: 'customer' | 'admin';
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent implements OnInit {
  private router = inject(Router);

  user$: Observable<NavUser | null>;
  itemCount$: Observable<number>;
  private userSubject = new BehaviorSubject<NavUser | null>(null);
  private itemCountSubject = new BehaviorSubject<number>(0);

  constructor() {
    this.user$ = this.userSubject.asObservable();
    this.itemCount$ = this.itemCountSubject.asObservable();
  }

  ngOnInit(): void {
    this.initializeUser();
    this.initializeItemCount();
  }

  private initializeUser(): void {
  const updateUser = () => {
    const userName = localStorage.getItem('user_name');
    const userEmail = localStorage.getItem('user_email');
    const userRole = localStorage.getItem('user_role') as 'customer' | 'admin' | null;
    const token = localStorage.getItem('auth_token');

    if (token && userName && userEmail && userRole) {
      this.userSubject.next({
        name: userName,
        email: userEmail,
        role: userRole,
      });
    } else {
      this.userSubject.next(null);
    }
  };

  updateUser();
  window.addEventListener('storage', updateUser);
  setInterval(updateUser, 1000);
}

  private initializeItemCount(): void {
    const updateCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const total = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
      this.itemCountSubject.next(total);
    };

    // Run on load
    updateCount();

    // Listen for changes across tabs
    window.addEventListener('storage', updateCount);

    // Poll every second to catch same-tab updates
    setInterval(updateCount, 1000);
  }

  updateItemCount(count: number): void {
    this.itemCountSubject.next(count);
    localStorage.setItem('cart_count', count.toString());
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_email');
    this.itemCountSubject.next(0);
    localStorage.removeItem('cart_count');
    localStorage.removeItem('cart');
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }
}