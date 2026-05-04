import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

export interface CartItem {
  id: string;
  name: string;
  image?: string;
  price: number;
  size: string;
  toppings: string[];
  quantity: number;
  subtotal: number;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    const raw = localStorage.getItem('cart');
    this.cartItems = raw ? JSON.parse(raw) : [];
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  get totalItems(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  get subtotal(): number {
    return this.cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  }

  adjustQuantity(index: number, delta: number) {
    const item = this.cartItems[index];
    const next = item.quantity + delta;
    if (next < 1) { this.removeItem(index); return; }
    if (next > 10) return;
    item.quantity = next;
    item.subtotal = item.price * item.quantity;
    this.saveCart();
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
    this.saveCart();
  }

  clearCart() {
    if (confirm('Remove all items from your cart?')) {
      this.cartItems = [];
      this.saveCart();
    }
  }

  continueShopping() { this.router.navigate(['/menu']); }

  proceedToCheckout() {
    if (this.cartItems.length === 0) return;
    this.router.navigate(['/checkout']);
  }
}