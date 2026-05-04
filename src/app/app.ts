import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private location = inject(Location);
  private router = inject(Router);

  protected title = 'ice-cream-ordering-app';

  goBack(): void {
    if (window.history.length > 1) {
      this.location.back();
      return;
    }

    const token = localStorage.getItem('auth_token');
    this.router.navigate([token ? '/home' : '/login']);
  }

  showBackButton(): boolean {
    const currentUrl = this.router.url.split('?')[0];
    return currentUrl !== '/login' && currentUrl !== '/register' && currentUrl !== '/';
  }
}
