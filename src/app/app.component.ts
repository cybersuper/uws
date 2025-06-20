// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router'; // <--- MUST BE IMPORTED
// import { RouterLink } from '@angular/router'; // Not strictly needed here, but doesn't hurt

import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';

// Interfaces are typically in a shared file or here if only AppComponent uses them directly for data
// (though in current setup, HomePageContentComponent holds most data)
// interface Product { /* ... */ }
// interface Testimonial { /* ... */ }
// interface CategoryItem { /* ... */ }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet, // <--- MUST BE INCLUDED IN IMPORTS
    // RouterLink,   // Can be removed if not directly using routerLink in app.component.html
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'undergroundwearshop';

  // Make sure all dummy data arrays are GONE from here, they belong to HomePageContentComponent now.
  // newArrivalsProducts: Product[] = [...];
  // topSellingProducts: Product[] = [...];
  // testimonials: Testimonial[] = [...];
  // categoryBrowseItems: CategoryItem[] = [...];

  ngOnInit(): void { }
}