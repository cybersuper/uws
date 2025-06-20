// src/app/services/cart.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators'; // Import map operator
import { CartItem } from '../interfaces/cart-item';
import { Product } from '../interfaces/product';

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
   * Adds a product to the cart or updates its quantity if it already exists.
   * @param product The product to add.
   * @param quantity The quantity to add. Defaults to 1.
   * @param selectedColor The selected color (optional).
   * @param selectedSize The selected size (optional).
   */
  addToCart(product: Product, quantity: number = 1, selectedColor?: string, selectedSize?: string): void {
    const currentItems = this.cartItemsSubject.value;
    const existingItemIndex = currentItems.findIndex(item =>
      item.id === product.id &&
      item.selectedColor === selectedColor &&
      item.selectedSize === selectedSize
    );

    if (existingItemIndex > -1) {
      // Update quantity of existing item
      const updatedItems = [...currentItems];
      updatedItems[existingItemIndex].quantity += quantity;
      this.cartItemsSubject.next(updatedItems);
    } else {
      // Add new item
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: quantity,
        selectedColor: selectedColor,
        selectedSize: selectedSize
      };
      this.cartItemsSubject.next([...currentItems, newItem]);
    }
    this.saveCart();
  }

  /**
   * Updates the quantity of a specific item in the cart.
   * If newQuantity is 0 or less, the item is removed.
   * @param itemId The ID of the item to update.
   * @param newQuantity The new quantity.
   */
  updateItemQuantity(itemId: number, newQuantity: number): void {
    if (newQuantity <= 0) {
      this.removeFromCart(itemId);
      return;
    }

    const currentItems = this.cartItemsSubject.value;
    const updatedItems = currentItems.map(item =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    );
    this.cartItemsSubject.next(updatedItems);
    this.saveCart();
  }

  /**
   * Removes an item from the cart.
   * @param itemId The ID of the item to remove.
   */
  removeFromCart(itemId: number): void {
    const currentItems = this.cartItemsSubject.value;
    const updatedItems = currentItems.filter(item => item.id !== itemId);
    this.cartItemsSubject.next(updatedItems);
    this.saveCart();
  }

  /**
   * Clears all items from the cart.
   */
  clearCart(): void {
    this.cartItemsSubject.next([]);
    this.saveCart();
  }

  /**
   * Calculates the total number of items (sum of quantities) in the cart.
   */
  getCartItemCount(): Observable<number> {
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
          // Safely parse price string, removing currency symbols if present
          const price = parseFloat(item.price.replace(/[^0-9.-]+/g, ""));
          return total + (price * item.quantity);
        }, 0);
      })
    );
  }
}