import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MenuService, IceCreamItem } from '../../services/menu';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html'
})
export class Menu implements OnInit {

  private menuService = inject(MenuService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);

  menuItems: IceCreamItem[] = [];

  async ngOnInit() {
    const items = await this.menuService.getMenuItems();
    this.menuItems = items;
    this.cdr.detectChanges();
  }

  customize(item: IceCreamItem) {
    this.router.navigate(['/customize'], {
      queryParams: { id: item.id },
      state: { item },
    });
  }
}