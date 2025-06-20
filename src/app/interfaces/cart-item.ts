// src/app/interfaces/cart-item.ts
import { Product } from './product';

// Extend Product to inherit its properties, then add cart-specific properties
export interface CartItem extends Product {
  cartItemId: string; // A unique ID for this specific cart entry (e.g., product ID + selected color + selected size)
  quantity: number;
  selectedColor?: string; // Store selected color if applicable
  selectedSize?: string;  // Store selected size if applicable
}