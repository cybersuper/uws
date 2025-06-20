// src/app/components/header/header.component.ts
import { Component, OnInit, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service'; // Import the CartService
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit, OnDestroy {
  isMobileMenuOpen: boolean = false;
  isDropdownOpen: boolean = false;
  getCartQuantity$: Observable<number>; // Use Observable for cart count
  private cartSubscription: Subscription | undefined;

  constructor(private cartService: CartService) { // Inject CartService
    this.getCartQuantity$ = this.cartService.getCartQuantity();
  }

  ngOnInit(): void {
    // You might want to subscribe here if you need to react to changes,
    // but using async pipe in HTML is often sufficient.
    // Example for logging:
    // this.cartSubscription = this.cartItemCount$.subscribe(count => {
    //   console.log('Header cart item count:', count);
    // });
  }

  ngOnDestroy(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  onNavLinkClick(linkName: string): void {
    console.log(`${linkName} clicked`);
    // Implement actual navigation logic or close mobile menu
    this.isMobileMenuOpen = false; // Close mobile menu on link click
  }

  onSearch(event: Event): void {
    const searchTerm = (event.target as HTMLInputElement).value;
    console.log('Search term:', searchTerm);
    // Implement search logic here
  }

  toggleDropdown(event: Event): void {
    event.stopPropagation();
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const targetElement = event.target as HTMLElement;
    // Check if the click was outside the dropdown button and the dropdown content
    if (!targetElement.closest('.user-profile-dropdown')) {
      this.isDropdownOpen = false;
    }
  }
}