import { NgStyle } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Product } from '../models/product-card';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [NgStyle],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  product = input.required<Product>();
  addToCart = output<Product>();
}
