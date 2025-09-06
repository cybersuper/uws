import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { UserDTO } from '../../interfaces/user';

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
  getCartQuantity$: Observable<number>;
  private cartSubscription: Subscription | undefined;

  // No need to declare and assign in ngOnInit, they are public properties of the service
  isAuthenticated$!: Observable<boolean>;
  currentUser$!: Observable<UserDTO | null>;

  constructor(
    private cartService: CartService,
    private authService: AuthService
  ) {
    this.getCartQuantity$ = this.cartService.getCartQuantity();
    // Assign the public observables from the service directly in the constructor
    this.isAuthenticated$ = this.authService.isAuthenticated$;
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit(): void {
    // No need for redundant assignments here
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
    this.isMobileMenuOpen = false;
  }

  onSearch(event: Event): void {
    const searchTerm = (event.target as HTMLInputElement).value;
    console.log('Search term:', searchTerm);
  }

  toggleDropdown(event: Event): void {
    event.stopPropagation();
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  logout(): void {
    this.authService.logout();
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    if (!event.target) {
      return;
    }
    const targetElement = event.target as HTMLElement;
    // Check if the click is outside the dropdown and the dropdown toggle button
    const isClickOutside = !targetElement.closest('.relative.inline-block.text-left');
    if (isClickOutside) {
      this.isDropdownOpen = false;
    }
  }
}