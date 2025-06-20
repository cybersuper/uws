// src/app/services/cart.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators'; // Import map operator
import { CartItem } from '../interfaces/cart-item'; // Make sure this path is correct
import { Product } from '../interfaces/product';   // Make sure this path is correct

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  cartItems$: Observable<CartItem[]> = this.cartItemsSubject.asObservable();

  constructor() { }

  private saveCart(): void {
    localStorage.setItem('cartItems', JSON.stringify(this.cartItemsSubject.value));
  }

  private loadCart(): CartItem[] {
    const cart = localStorage.getItem('cartItems');
    return cart ? JSON.parse(cart) : [];
  }

  /**
   * Generates a unique ID for a cart item based on product ID, color, and size.
   */
  private generateCartItemId(productId: number, selectedColor?: string, selectedSize?: string): string {
    return `${productId}-${selectedColor || 'none'}-${selectedSize || 'none'}`;
  }

  /**
   * Adds a product to the cart or updates its quantity if it already exists.
   * @param product The product to add.
   * @param quantity The quantity to add. Defaults to 1.
   * @param selectedColor The selected color (optional).
   * @param selectedSize The selected size (optional).
   */
  addToCart(product: Product, quantity: number = 1, selectedColor?: string, selectedSize?: string): void {
    const currentItems = this.cartItemsSubject.value;
    const itemToAddId = this.generateCartItemId(product.id, selectedColor, selectedSize);

    const existingItemIndex = currentItems.findIndex(item => item.cartItemId === itemToAddId);

    if (existingItemIndex > -1) {
      // Item exists, update quantity
      const updatedItems = [...currentItems];
      updatedItems[existingItemIndex].quantity += quantity;
      this.cartItemsSubject.next(updatedItems);
    } else {
      // Item does not exist, add new item
      const newItem: CartItem = {
        ...product, // Spread all properties from Product
        cartItemId: itemToAddId,
        quantity,
        selectedColor,
        selectedSize
      };
      this.cartItemsSubject.next([...currentItems, newItem]);
    }
    this.saveCart();
  }

  /**
   * Removes an item from the cart based on its unique cartItemId.
   */
  removeFromCart(cartItemId: string): void {
    const updatedItems = this.cartItemsSubject.value.filter(item => item.cartItemId !== cartItemId);
    this.cartItemsSubject.next(updatedItems);
    this.saveCart();
  }

  /**
   * Updates the quantity of a specific cart item.
   * If quantity is 0 or less, the item is removed.
   */
  updateCartItemQuantity(cartItemId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(cartItemId);
      return;
    }

    const updatedItems = this.cartItemsSubject.value.map(item =>
      item.cartItemId === cartItemId ? { ...item, quantity: quantity } : item
    );
    this.cartItemsSubject.next(updatedItems);
    this.saveCart();
  }

  /**
   * Calculates the total quantity of all items in the cart.
   */
  getCartQuantity(): Observable<number> {
    return this.cartItems$.pipe(
      map(items => items.reduce((total, item) => total + item.quantity, 0))
    );
  }

  /**
   * Calculates the total price of all items in the cart.
   * Assumes product.price is a string like "$XX.YY" or "XX.YY"
   */
  getCartTotal(): Observable<number> {
    return this.cartItems$.pipe(
      map(items => {
        return items.reduce((total, item) => {
          // Safely parse price string, removing non-numeric characters except decimal and sign
          const price = parseFloat(item.price.replace(/[^\\d.-]/g, ''));
          return total + (isNaN(price) ? 0 : (price * item.quantity)); // Handle NaN from parseFloat
        }, 0);
      })
    );
  }

  /**
   * Clears all items from the cart.
   */
  clearCart(): void {
    this.cartItemsSubject.next([]);
    this.saveCart();
  }
}