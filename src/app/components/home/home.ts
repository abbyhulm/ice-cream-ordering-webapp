import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuService, IceCreamItem } from '../../services/menu';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private router = inject(Router);
  private menuService = inject(MenuService);

  menuItems: IceCreamItem[] = [];
  isLoggedIn: boolean = false;

  ngOnInit() {
    this.checkAuthStatus();
    this.loadMenuPreview();
  }

  checkAuthStatus(): void {
    const token = localStorage.getItem('auth_token');
    this.isLoggedIn = !!token;
  }

  async loadMenuPreview() {
    try {
      const items = await this.menuService.getMenuItems();
      this.menuItems = items.slice(0, 6);
    } catch (error) {
      console.error('Error loading menu items:', error);
    }
  }

  goToMenu() {
    this.router.navigate(['/menu']);
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
