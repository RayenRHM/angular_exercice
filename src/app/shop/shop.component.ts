import { Component, computed, signal } from '@angular/core';
import { Product } from '../models/product-card';
import { ProductCard } from '../product-card/product-card.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop {
  products = signal<Product[]>([
    { name: 'Keyboard', price: 40, category: 'tech', stock: 5 },
    { name: 'Laptop', price: 1500, category: 'tech', stock: 2 },
    { name: 'Angular for Beginners', price: 35, category: 'book', stock: 0 },
    { name: 'Jacket', price: 120, category: 'clothes', stock: 3 },
  ]);
  cart = signal<Product[]>([]);
  total = computed(() => this.cart().reduce((sum, product) => sum + product.price, 0));

  onAddToCart(product: Product): void {
    this.cart.update((list) => [...list, product]);
  }
}
