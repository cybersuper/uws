// src/app/interfaces/cart-item.ts
export interface CartItem {
  id: number;
  name: string;
  price: string; // Consider changing to number if you only store numerical prices
  quantity: number;
  image: string; // URL to product image
  selectedColor?: string;
  selectedSize?: string;
}