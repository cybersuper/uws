// src/app/components/product-detail/product-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductShowcaseComponent } from '../product-showcase/product-showcase.component';

// Assuming Product interface is now in a central file:
import { Product } from '../../interfaces/product';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, NgFor, NgIf, RouterLink, ProductShowcaseComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined; // The currently displayed product
  relatedProducts: Product[] = []; // For the "You Might Also Like" section
  selectedColor: string | undefined; // To track the selected color
  selectedSize: string | undefined;  // To track the selected size
  selectedQuantity: number = 1;     // To track the quantity
  activeTab: 'description' | 'reviews' | 'faqs' = 'description'; // For tab navigation

  // Dummy data for all products (you might fetch this from a service later)
  // This data *must* match the Product interface completely.
  allProducts: Product[] = [
   {
     id: 1,
     name: 'Classic Black T-Shirt',
     image: 'assets/tshirt.png',
     price: '$29.99',
     rating: 4.5,
     originalPrice: '$35.00',
     discount: '15% Off',
     category: 'T-Shirts',
     mainImage: 'assets/tshirt.png',
     thumbnailImages: ['assets/tshirt.png', 'assets/tshirt_front.png', 'assets/tshirt_back.png'],
     reviewCount: 120,
     description: 'A classic black t-shirt made from 100% premium cotton. Perfect for everyday wear.',
     longDescription: 'Our classic black t-shirt offers timeless style and ultimate comfort. Crafted from a soft, breathable 100% premium cotton fabric, it’s designed for durability and a perfect fit. Ideal for layering or as a standalone piece, this versatile tee is a wardrobe essential. Features a crew neck and short sleeves.',
     materials: '100% Premium Cotton',
     colors: [{ name: 'Black', hex: '#000000' }, { name: 'White', hex: '#FFFFFF' }, { name: 'Grey', hex: '#808080' }],
     availableSizes: ['S', 'M', 'L', 'XL'],
     relatedProductIds: [2, 3, 4]
   },
   {
    id: 2,
    name: 'Denim Jeans - Slim Fit',
    image: 'assets/denim.png',
    price: '$79.99',
    rating: 4.2,
    category: 'Jeans',
    mainImage: 'assets/denim.png',
    thumbnailImages: ['assets/denim.png', 'assets/denim_detail1.png', 'assets/denim_detail2.png'],
    reviewCount: 85,
    description: 'Stylish slim-fit denim jeans with a comfortable stretch.',
    longDescription: 'Achieve a modern look with our slim-fit denim jeans. Made from a durable denim blend with a hint of stretch for all-day comfort. These jeans feature a classic five-pocket design, zip fly with button closure, and a versatile wash that pairs well with anything. Perfect for casual outings or dressing up.',
    materials: '98% Cotton, 2% Spandex',
    colors: [{ name: 'Blue', hex: '#3B82F6' }, { name: 'Black', hex: '#000000' }],
    availableSizes: ['28', '30', '32', '34', '36'],
    relatedProductIds: [1, 3, 5]
   },
   {
    id: 3,
    name: 'Hoodie - Grey',
    image: 'assets/hoodie.png',
    price: '$59.99',
    rating: 4.8,
    originalPrice: '$65.00',
    discount: 'Early Bird',
    category: 'Hoodies',
    mainImage: 'assets/hoodie.png',
    thumbnailImages: ['assets/hoodie.png', 'assets/hoodie_worn.png'],
    reviewCount: 200,
    description: 'Cozy and stylish grey hoodie, perfect for layering.',
    longDescription: 'Stay warm and fashionable with our soft grey hoodie. Crafted from a premium cotton-polyester blend, it features a comfortable fleece lining, adjustable drawstring hood, and a spacious kangaroo pocket. Its minimalist design makes it an ideal choice for relaxed days or casual layering.',
    materials: '80% Cotton, 20% Polyester',
    colors: [{ name: 'Grey', hex: '#808080' }, { name: 'Black', hex: '#000000' }, { name: 'Navy', hex: '#000080' }],
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    relatedProductIds: [1, 2, 6]
   },
   {
    id: 4,
    name: 'Sport Sneakers - White',
    image: 'assets/sneakers.png',
    price: '$89.00',
    rating: 4.6,
    category: 'Footwear',
    mainImage: 'assets/sneakers.png',
    thumbnailImages: ['assets/sneakers.png', 'assets/sneakers_side.png', 'assets/sneakers_sole.png'],
    reviewCount: 150,
    description: 'Lightweight and comfortable sport sneakers for everyday activity.',
    longDescription: 'Experience superior comfort and style with our white sport sneakers. Designed for both athletic performance and casual wear, these sneakers feature a breathable mesh upper, cushioned sole, and excellent grip. Their clean white design makes them incredibly versatile.',
    materials: 'Mesh, Rubber Sole',
    colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Black', hex: '#000000' }],
    availableSizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    relatedProductIds: [5, 6, 7]
   },
   {
    id: 5,
    name: 'Baseball Cap - Red',
    image: 'assets/cap.png',
    price: '$19.99',
    rating: 4.0,
    category: 'Accessories',
    mainImage: 'assets/cap.png',
    thumbnailImages: ['assets/cap.png', 'assets/cap_side.png'],
    reviewCount: 60,
    description: 'Classic red baseball cap with adjustable strap.',
    longDescription: 'Add a pop of color to your outfit with our classic red baseball cap. Made from durable cotton twill, it features a curved brim and an adjustable strap for a comfortable, custom fit. Perfect for sunny days or adding a sporty touch to your look.',
    materials: '100% Cotton Twill',
    colors: [{ name: 'Red', hex: '#FF0000' }, { name: 'Blue', hex: '#0000FF' }, { name: 'Black', hex: '#000000' }],
    availableSizes: ['One Size'],
    relatedProductIds: [4, 6, 1]
   },
   {
    id: 6,
    name: 'Winter Jacket - Puffer',
    image: 'assets/jacket.png',
    price: '$129.99',
    rating: 4.7,
    category: 'Jackets',
    mainImage: 'assets/jacket.png',
    thumbnailImages: ['assets/jacket.png', 'assets/jacket_front.png', 'assets/jacket_detail.png'],
    reviewCount: 95,
    description: 'Warm and stylish puffer jacket, ideal for cold weather.',
    longDescription: 'Brave the cold in style with our insulated puffer jacket. Featuring a water-resistant outer shell and a cozy synthetic fill, it provides excellent warmth without bulk. Designed with a high collar, full-zip front, and zippered pockets for practicality.',
    materials: 'Polyester, Synthetic Insulation',
    colors: [{ name: 'Black', hex: '#000000' }, { name: 'Navy', hex: '#000080' }, { name: 'Green', hex: '#008000' }],
    availableSizes: ['S', 'M', 'L', 'XL'],
    relatedProductIds: [3, 7, 2]
   },
   {
    id: 7,
    name: 'Graphic Print T-Shirt',
    image: 'assets/graphic_tshirt.png',
    price: '$34.99',
    rating: 4.3,
    category: 'T-Shirts',
    mainImage: 'assets/graphic_tshirt.png',
    thumbnailImages: ['assets/graphic_tshirt.png', 'assets/graphic_tshirt_design.png'],
    reviewCount: 70,
    description: 'Unique graphic print t-shirt for a standout look.',
    longDescription: 'Express your individuality with our graphic print t-shirt. Made from soft cotton, it features a unique, high-quality print on the front. This tee combines comfort with a bold aesthetic, perfect for casual wear or making a statement.',
    materials: '100% Cotton',
    colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Black', hex: '#000000' }],
    availableSizes: ['S', 'M', 'L', 'XL'],
    relatedProductIds: [1, 8, 3]
   },
   {
    id: 8,
    name: 'Cargo Shorts - Khaki',
    image: 'assets/cargo_shorts.png',
    price: '$45.00',
    rating: 4.1,
    category: 'Shorts',
    mainImage: 'assets/cargo_shorts.png',
    thumbnailImages: ['assets/cargo_shorts.png', 'assets/cargo_shorts_detail.png'],
    reviewCount: 55,
    description: 'Comfortable khaki cargo shorts with multiple pockets.',
    longDescription: 'Our khaki cargo shorts are designed for comfort and utility. Made from durable cotton, they feature multiple practical pockets, an adjustable waistband, and a relaxed fit, making them perfect for outdoor activities or casual summer days.',
    materials: '100% Cotton',
    colors: [{ name: 'Khaki', hex: '#F0E68C' }, { name: 'Green', hex: '#008000' }],
    availableSizes: ['28', '30', '32', '34', '36'],
    relatedProductIds: [2, 7, 5]
   }
  ];

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const productId = Number(params.get('id'));
      this.product = this.allProducts.find(p => p.id === productId);

      if (this.product) {
        this.loadRelatedProducts(this.product.id);
      }
    });
  }

  selectColor(color: string): void {
    this.selectedColor = color;
    console.log('Selected color:', this.selectedColor);
  }

  selectSize(size: string): void {
    this.selectedSize = size;
    console.log('Selected size:', this.selectedSize);
  }

  updateQuantity(delta: number): void {
    this.selectedQuantity = Math.max(1, this.selectedQuantity + delta);
    console.log('Selected quantity:', this.selectedQuantity);
  }

  addToCart(): void {
    if (this.product) {
      console.log(`Added ${this.selectedQuantity} of ${this.product.name} (Color: ${this.selectedColor || 'N/A'}, Size: ${this.selectedSize || 'N/A'}) to cart!`);
      // Implement actual cart logic here (e.g., add to a CartService)
      alert(`Added ${this.selectedQuantity} x ${this.product.name} to cart!`);
    }
  }

  buyNow(): void {
    if (this.product) {
      console.log(`Buying ${this.selectedQuantity} of ${this.product.name} (Color: ${this.selectedColor || 'N/A'}, Size: ${this.selectedSize || 'N/A'}) immediately!`);
      // Implement immediate purchase logic here
      alert(`Buying ${this.selectedQuantity} x ${this.product.name} now!`);
    }
  }

  setTab(tab: 'description' | 'reviews' | 'faqs'): void {
    this.activeTab = tab;
  }

  loadRelatedProducts(currentProductId: number): void {
    const currentProduct = this.allProducts.find(p => p.id === currentProductId);
    if (currentProduct && currentProduct.relatedProductIds) {
      this.relatedProducts = this.allProducts.filter(p =>
        currentProduct.relatedProductIds?.includes(p.id)
      );
    }
  }
}