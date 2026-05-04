import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { MenuService, IceCreamItem } from '../../services/menu';

@Component({
  selector: 'app-customization',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customization.html',
  styleUrl: './customization.css',
})
export class Customization implements OnInit {
  item: IceCreamItem | null = null;

  sizes = [
    { label: 'Small', oz: '2 oz', multiplier: 1.0 },
    { label: 'Medium', oz: '4 oz', multiplier: 1.5 },
    { label: 'Large', oz: '6 oz', multiplier: 2.0 },
  ];

  toppingOptions = [
    { name: 'Hot Fudge', emoji: '🍫' },
    { name: 'Caramel Sauce', emoji: '🍮' },
    { name: 'Rainbow Sprinkles', emoji: '🌈' },
    { name: 'Whipped Cream', emoji: '🍦' },
    { name: 'Crushed Oreos', emoji: '🍪' },
    { name: 'Gummy Bears', emoji: '🐻' },
    { name: 'Fresh Strawberries', emoji: '🍓' },
    { name: 'Chopped Nuts', emoji: '🥜' },
    { name: 'Maraschino Cherry', emoji: '🍒' },
    { name: 'Coconut Flakes', emoji: '🥥' },
    { name: 'Brownie Bites', emoji: '🟫' },
    { name: 'Mochi Pieces', emoji: '⚪' },
  ];

  selectedSize = this.sizes[1];
  selectedToppings: string[] = [];
  quantity = 1;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private menuService: MenuService,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    const id = this.route.snapshot.queryParamMap.get('id');

    if (id) {
      const items = await this.menuService.getMenuItems();
      this.item = items.find((i) => i.id === id) ?? null;
      this.cdr.detectChanges();
    }

    if (!this.item) {
      this.router.navigate(['/menu']);
    }
  }

  selectSize(size: (typeof this.sizes)[0]) {
    this.selectedSize = size;
  }

  toggleTopping(name: string) {
    const idx = this.selectedToppings.indexOf(name);
    if (idx === -1) {
      if (this.selectedToppings.length < 4) {
        this.selectedToppings.push(name);
      }
    } else {
      this.selectedToppings.splice(idx, 1);
    }
  }

  isToppingSelected(name: string): boolean {
    return this.selectedToppings.includes(name);
  }

  adjustQuantity(delta: number) {
    const next = this.quantity + delta;
    if (next >= 1 && next <= 10) this.quantity = next;
  }

  get basePrice(): number {
    return this.item?.price ?? 0;
  }

  get unitPrice(): number {
    return this.basePrice * this.selectedSize.multiplier;
  }

  get totalPrice(): number {
    return this.unitPrice * this.quantity;
  }

  addToCart() {
    if (!this.item) return;

    const cartItem = {
      id: this.item.id,
      name: this.item.name,
      image: this.item.image,
      price: this.unitPrice,
      size: this.selectedSize.label,
      toppings: [...this.selectedToppings],
      quantity: this.quantity,
      subtotal: this.totalPrice,
    };

    const existing: any[] = JSON.parse(localStorage.getItem('cart') || '[]');

    const matchIdx = existing.findIndex(
      (c) => c.id === cartItem.id && c.size === cartItem.size
    );
    if (matchIdx !== -1) {
      existing[matchIdx].quantity += cartItem.quantity;
      existing[matchIdx].subtotal =
        existing[matchIdx].price * existing[matchIdx].quantity;
    } else {
      existing.push(cartItem);
    }

    localStorage.setItem('cart', JSON.stringify(existing));
    this.router.navigate(['/cart']);
  }

  goBack() {
    this.router.navigate(['/menu']);
  }
}