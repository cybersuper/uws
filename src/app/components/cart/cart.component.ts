// src/app/components/cart/cart.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router'; // Important for [routerLink]
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';
import { CartItem } from '../../interfaces/cart-item'; // Make sure this path is correct

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    NgFor,
    NgIf,
    RouterLink, // Essential for routerLink to work
    CurrencyPipe // Used for formatting prices
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css' // Optional: create this file if you have specific styles
})
export class CartComponent implements OnInit {
  cartItems$: Observable<CartItem[]>;
  cartTotal$: Observable<number>;
  cartQuantity$: Observable<number>;

  constructor(private cartService: CartService) {
    // Assign observables directly in constructor or ngOnInit
    this.cartItems$ = this.cartService.cartItems$;
    this.cartTotal$ = this.cartService.getCartTotal();
    this.cartQuantity$ = this.cartService.getCartQuantity();
  }

  ngOnInit(): void {
    // Any initialization logic if needed beyond observable assignments
  }

  /**
   * Removes a specific item from the cart.
   * @param cartItemId The unique identifier of the cart item to remove.
   */
  removeFromCart(cartItemId: string): void {
    this.cartService.removeFromCart(cartItemId);
  }

  /**
   * Updates the quantity of a specific cart item.
   * @param item The CartItem object.
   * @param delta The change in quantity (+1 for increase, -1 for decrease).
   */
  updateQuantity(item: CartItem, delta: number): void {
    const newQuantity = item.quantity + delta;
    this.cartService.updateCartItemQuantity(item.cartItemId, newQuantity);
  }

  /**
   * Handles the checkout process (placeholder).
   */
  checkout(): void {
    alert('Proceeding to checkout! (This is a placeholder)');
    // Here you would typically navigate to a checkout page,
    // send cart data to a backend, etc.
    this.cartService.clearCart(); // Optionally clear cart after checkout
  }
}