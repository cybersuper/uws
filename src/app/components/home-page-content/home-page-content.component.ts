// src/app/components/home-page-content/home-page-content.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import interfaces from your central interfaces folder
import { Product } from '../../interfaces/product';
import { CategoryItem } from '../../interfaces/category-item';

// Import all the components used within this Home Page Content
import { HeroComponent } from '../hero/hero.component';
import { ProductShowcaseComponent } from '../product-showcase/product-showcase.component';
import { CategoryBrowseComponent } from '../category-browse/category-browse.component';

// Ensure NO local interface definitions for Product, Testimonial, CategoryItem here.

@Component({
  selector: 'app-home-page-content',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    ProductShowcaseComponent,
    CategoryBrowseComponent
  ],
  templateUrl: './home-page-content.component.html',
  styleUrl: './home-page-content.component.css'
})
export class HomePageContentComponent implements OnInit {
  newArrivalsProducts: Product[] = [
    {
      id: 1, // Matches product in product-detail.component.ts
      name: 'Essential Oversized T-Shirt',
      category: 'Homme',
      image: 'assets/products/product1/main.png',
      price: '$35.00',
      originalPrice: '$45.00',
      discount: '22% OFF',
      rating: 4.5,
      reviewCount: 120,
      description: 'A classic oversized t-shirt crafted from premium soft cotton for ultimate comfort and a relaxed fit. Perfect for everyday wear.'
    },
    {
      id: 2, // Matches product in product-detail.component.ts
      name: 'Streetwear Cargo Pants',
      category: 'Homme',
      image: 'assets/products/product2/main.png',
      price: '$70.00',
      originalPrice: '$90.00',
      discount: '22% OFF',
      rating: 4.2,
      reviewCount: 85,
      description: 'Durable and stylish cargo pants with multiple pockets, perfect for a modern streetwear look.'
    },
    {
      id: 3, // Matches product in product-detail.component.ts
      name: 'Vintage Wash Hoodie',
      category: 'Femme',
      image: 'assets/products/product3/main.png',
      price: '$60.00',
      originalPrice: '$75.00',
      discount: '20% OFF',
      rating: 4.7,
      reviewCount: 150,
      description: 'Super soft hoodie with a unique vintage wash, perfect for a cozy yet stylish look.'
    }
  ];

  topSellingProducts: Product[] = [
    {
      id: 4, // Matches product in product-detail.component.ts
      name: 'Graphic Print Skateboard Deck',
      category: 'Accessories',
      image: 'assets/products/product4/main.png',
      price: '$55.00',
      rating: 4.9,
      reviewCount: 95,
      description: 'High-quality skateboard deck with an exclusive graphic print, ready for custom setup.'
    },
    {
      id: 5, // Matches product in product-detail.component.ts
      name: 'Minimalist Leather Wallet',
      category: 'Accessories',
      image: 'assets/products/product5/main.png',
      price: '$40.00',
      rating: 4.6,
      reviewCount: 70,
      description: 'Sleek, slim leather wallet designed for essential cards and cash, crafted from genuine leather.'
    },
    {
      id: 6, // Matches product in product-detail.component.ts
      name: 'Distressed Denim Jacket',
      category: 'Femme',
      image: 'assets/products/product6/main.png',
      price: '$95.00',
      originalPrice: '$120.00',
      discount: '21% OFF',
      rating: 4.8,
      reviewCount: 110,
      description: 'Classic denim jacket with a modern distressed finish, perfect for an edgy, casual look.'
    }
  ];

  // REMOVE: testimonials: Testimonial[] = [ /* ... */ ]; // Delete this entire array

  categoryBrowseItems: CategoryItem[] = [
    { id: 1, name: 'Homme', image: 'assets/homme_category.png' },
    { id: 2, name: 'Kids', image: 'assets/kids_category.png' },
    { id: 3, name: 'Femme', image: 'assets/femme_category.png' },
    { id: 4, name: 'Accessories', image: 'assets/acc.jpg' },
    { id: 5, name: 'Collections', image: 'assets/collections_category.png' },
    { id: 6, name: 'More..', image: 'assets/more_category.png' }
  ];

  constructor() { }
  ngOnInit(): void { }
}