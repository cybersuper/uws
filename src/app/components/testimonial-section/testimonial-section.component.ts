// src/app/components/testimonial-section/testimonial-section.component.ts
import { Component, Input, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule, NgClass, NgForOf, DecimalPipe } from '@angular/common'; // NgForOf, DecimalPipe for formatting

// Define Testimonial interface (or import if you have a shared interfaces file)
interface Testimonial {
  id: number;
  name: string;
  rating: number;
  review: string;
  verified: boolean;
}

@Component({
  selector: 'app-testimonial-section',
  standalone: true,
  imports: [CommonModule], // Ensure these are imported
  templateUrl: './testimonial-section.component.html',
  styleUrls: ['./testimonial-section.component.css']
})
export class TestimonialSectionComponent implements OnInit, AfterViewInit {
  @Input() testimonials: Testimonial[] = []; // Input to receive testimonials from parent

  @ViewChild('scrollContainer') scrollContainer!: ElementRef;

  showLeftArrow: boolean = false; // Controls left arrow visibility
  showRightArrow: boolean = true; // Controls right arrow visibility

  constructor() { }

  ngOnInit(): void {
    // Initialization logic if needed
  }

  ngAfterViewInit(): void {
    // Set initial arrow visibility after the view (and content) has rendered
    setTimeout(() => {
      this.onScroll();
    }, 0);
  }

  /**
   * Handles the scroll event to dynamically show/hide navigation arrows.
   */
  onScroll(): void {
    const element = this.scrollContainer.nativeElement;
    const scrollThreshold = 5; // A small buffer to account for scroll inaccuracies

    // Show left arrow if scrolled more than the threshold from the beginning
    this.showLeftArrow = element.scrollLeft > scrollThreshold;

    // Show right arrow if there's still content to scroll to the right
    // (scrollLeft + clientWidth) should be less than total scrollWidth, accounting for threshold
    this.showRightArrow = (element.scrollWidth > element.clientWidth) &&
                          ((element.scrollLeft + element.clientWidth) < (element.scrollWidth - scrollThreshold));
  }

  /**
   * Scrolls the testimonial container to the right.
   */
  scrollRight(): void {
    if (this.scrollContainer) {
      const scrollAmount = this.scrollContainer.nativeElement.clientWidth * 0.8; // Scroll by 80% of container width
      this.scrollContainer.nativeElement.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  }

  /**
   * Scrolls the testimonial container to the left.
   */
  scrollLeft(): void {
    if (this.scrollContainer) {
      const scrollAmount = this.scrollContainer.nativeElement.clientWidth * 0.8; // Scroll by 80% of container width
      this.scrollContainer.nativeElement.scrollBy({
        left: -scrollAmount, // Scroll to the left
        behavior: 'smooth'
      });
    }
  }
}