// src/app/components/product-showcase/product-showcase.component.ts
import { Component, Input, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // <--- CRITICAL: MUST BE IMPORTED HERE

// Interface Product (ensure it matches the one in app.component.ts and product-detail.component.ts)
interface Product {
  id: number;
  name: string;
  image: string;
  price: string;
  rating?: number;
  originalPrice?: string;
  discount?: string;
}

@Component({
  selector: 'app-product-showcase',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule // <--- MUST BE INCLUDED IN IMPORTS ARRAY
  ],
  templateUrl: './product-showcase.component.html',
  styleUrl: './product-showcase.component.css'
})
export class ProductShowcaseComponent implements AfterViewInit, OnInit {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;

  @Input() title: string = 'Products';
  @Input() products: Product[] = [];

  showLeftFade: boolean = false;
  showRightFade: boolean = true;

  constructor() { }
  ngOnInit(): void { }
  ngAfterViewInit(): void {
    setTimeout(() => { this.onScroll(); }, 0);
  }
  onScroll(): void { /* ... */ }
  scrollRight(): void { /* ... */ }
  scrollLeft(): void { /* ... */ }
}