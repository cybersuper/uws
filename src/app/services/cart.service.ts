import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem } from '../interfaces/cart-item';
import { Product } from '../interfaces/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  cartItems$: Observable<CartItem[]> = this.cartItemsSubject.asObservable();

  constructor() { }

  /**
   * Loads cart items from localStorage.
   * @returns An array of CartItem objects.
   */
  private loadCart(): CartItem[] {
    const cart = localStorage.getItem('cartItems');
    return cart ? JSON.parse(cart) : [];
  }

  /**
   * Persists the current cart items to localStorage.
   */
  private saveCart(): void {
    localStorage.setItem('cartItems', JSON.stringify(this.cartItemsSubject.value));
  }

  /**
   * Generates a unique ID for a cart item based on product ID, color, and size.
   * @param productId The ID of the product.
   * @param selectedColor The selected color.
   * @param selectedSize The selected size.
   * @returns A unique string identifier.
   */
  private generateCartItemId(productId: number, selectedColor?: string, selectedSize?: string): string {
    return `${productId}-${selectedColor || 'none'}-${selectedSize || 'none'}`;
  }

  /**
   * Calculates the total quantity of all items in the cart.
   * @returns An observable of the total number of items.
   */
  getCartQuantity(): Observable<number> {
    return this.cartItems$.pipe(
      map(items => items.reduce((total, item) => total + item.quantity, 0))
    );
  }

  addToCart(product: Product, quantity: number = 1, selectedColor?: string, selectedSize?: string): void {
    const currentItems = this.cartItemsSubject.value;
    const itemToAddId = this.generateCartItemId(product.id, selectedColor, selectedSize);

    const existingItemIndex = currentItems.findIndex(item => item.cartItemId === itemToAddId);

    if (existingItemIndex > -1) {
      const updatedItems = [...currentItems];
      updatedItems[existingItemIndex].quantity += quantity;
      this.cartItemsSubject.next(updatedItems);
    } else {
      const newItem: CartItem = {
        ...product,
        cartItemId: itemToAddId,
        quantity,
        selectedColor,
        selectedSize
      };
      this.cartItemsSubject.next([...currentItems, newItem]);
    }
    this.saveCart();
  }

  removeFromCart(cartItemId: string): void {
    const updatedItems = this.cartItemsSubject.value.filter(item => item.cartItemId !== cartItemId);
    this.cartItemsSubject.next(updatedItems);
    this.saveCart();
  }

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

  getCartTotal(): Observable<number> {
    return this.cartItems$.pipe(
      map(items => {
        return items.reduce((total, item) => {
          const price = parseFloat(item.price.replace(/[^\\d.-]/g, ''));
          return total + (isNaN(price) ? 0 : (price * item.quantity));
        }, 0);
      })
    );
  }

  clearCart(): void {
    this.cartItemsSubject.next([]);
    this.saveCart();
  }
}
