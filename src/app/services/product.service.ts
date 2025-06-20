import { Injectable } from '@angular/core';
import { Product } from '../interfaces/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  // Dummy data for all products
  // THIS DATA WAS PREVIOUSLY IN product-detail.component.ts AND NOW LIVES HERE
  private allProducts: Product[] = [
    {
      id: 1,
      name: 'Essential Slim Fit Tee',
      image: 'assets/products/men_tee_black.png',
      mainImage: 'assets/products/men_tee_black.png',
      thumbnailImages: [
        'assets/products/men_tee_black_thumb1.png',
        'assets/products/men_tee_black_thumb2.png',
        'assets/products/men_tee_black_thumb3.png'
      ],
      price: '$29.99',
      rating: 4.5,
      reviewCount: 120,
      category: 'Men',
      description: 'A classic slim fit t-shirt made from 100% organic cotton. Perfect for everyday wear.',
      longDescription: 'Crafted for comfort and style, this essential slim fit tee is a versatile addition to any wardrobe. Its breathable organic cotton fabric ensures all-day comfort, while the tailored fit provides a modern silhouette. Ideal for layering or wearing on its own.',
      materials: '100% Organic Cotton',
      colors: [
        { name: 'Black', hex: '#000000' },
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Heather Grey', hex: '#A0A0A0' }
      ],
      availableSizes: ['S', 'M', 'L', 'XL'],
      relatedProductIds: [2, 3, 4]
    },
    {
      id: 2,
      name: 'High-Waisted Skinny Jeans',
      image: 'assets/products/women_jeans_blue.png',
      mainImage: 'assets/products/women_jeans_blue.png',
      thumbnailImages: [
        'assets/products/women_jeans_blue_thumb1.png',
        'assets/products/women_jeans_blue_thumb2.png'
      ],
      price: '$69.99',
      rating: 4.8,
      reviewCount: 95,
      category: 'Women',
      description: 'Comfortable and stylish high-waisted skinny jeans with a perfect stretch.',
      longDescription: 'These high-waisted skinny jeans are designed to flatter every figure. Made with a premium denim blend, they offer exceptional stretch and recovery, ensuring they hold their shape throughout the day. The classic blue wash makes them a versatile staple.',
      materials: '98% Cotton, 2% Spandex',
      colors: [
        { name: 'Blue', hex: '#3B82F6' },
        { name: 'Black', hex: '#000000' },
        { name: 'Grey', hex: '#808080' }
      ],
      availableSizes: ['26', '27', '28', '29', '30', '31', '32'],
      relatedProductIds: [1, 5, 6]
    },
    {
      id: 3,
      name: 'Kids Dino Print Hoodie',
      image: 'assets/products/kids_hoodie_green.png',
      mainImage: 'assets/products/kids_hoodie_green.png',
      thumbnailImages: [
        'assets/products/kids_hoodie_green_thumb1.png',
        'assets/products/kids_hoodie_green_thumb2.png'
      ],
      price: '$39.99',
      rating: 4.7,
      reviewCount: 210,
      category: 'Kids',
      description: 'Fun and cozy hoodie for kids with an all-over dinosaur print.',
      longDescription: 'Let your little one roar with joy in this super soft and comfortable dino print hoodie. Featuring a vibrant all-over dinosaur pattern and a cozy fleece lining, it\'s perfect for playful adventures or relaxing at home. Durable and easy to care for.',
      materials: '60% Cotton, 40% Polyester Fleece',
      colors: [
        { name: 'Green', hex: '#22C55E' },
        { name: 'Blue', hex: '#3B82F6' }
      ],
      availableSizes: ['2T', '3T', '4T', '5', '6', '7'],
      relatedProductIds: [7, 8, 9]
    },
    {
      id: 4,
      name: 'Classic Leather Jacket',
      image: 'assets/products/men_jacket_leather.png',
      mainImage: 'assets/products/men_jacket_leather.png',
      thumbnailImages: [
        'assets/products/men_jacket_leather_thumb1.png',
        'assets/products/men_jacket_leather_thumb2.png',
        'assets/products/men_jacket_leather_thumb3.png'
      ],
      price: '$189.99',
      rating: 4.9,
      reviewCount: 75,
      category: 'Men',
      description: 'Premium genuine leather jacket, a timeless piece for any wardrobe.',
      longDescription: 'Invest in timeless style with our classic leather jacket. Made from supple, genuine leather, this jacket features a sleek design, durable hardware, and a comfortable lining. It’s built to last and will only get better with age, making it a staple for years to come.',
      materials: '100% Genuine Leather, Polyester Lining',
      colors: [
        { name: 'Black', hex: '#000000' },
        { name: 'Brown', hex: '#8B4513' }
      ],
      availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
      relatedProductIds: [1, 2, 10]
    },
    {
      id: 5,
      name: 'Elegant Midi Dress',
      image: 'assets/products/women_dress_red.png',
      mainImage: 'assets/products/women_dress_red.png',
      thumbnailImages: [
        'assets/products/women_dress_red_thumb1.png',
        'assets/products/women_dress_red_thumb2.png'
      ],
      price: '$89.99',
      rating: 4.6,
      reviewCount: 150,
      category: 'Women',
      description: 'Flowy midi dress perfect for evening events or a stylish casual look.',
      longDescription: 'Embrace sophistication with our elegant midi dress. Its flattering silhouette and comfortable fabric make it suitable for various occasions, from a chic day out to an evening gathering. The subtle texture and rich color add a touch of luxury.',
      materials: '95% Polyester, 5% Spandex',
      colors: [
        { name: 'Red', hex: '#EF4444' },
        { name: 'Navy', hex: '#1C3D5A' },
        { name: 'Emerald', hex: '#059669' }
      ],
      availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
      relatedProductIds: [2, 6, 11]
    },
    {
      id: 6,
      name: 'Casual Denim Jacket',
      image: 'assets/products/women_jacket_denim.png',
      mainImage: 'assets/products/women_jacket_denim.png',
      thumbnailImages: [
        'assets/products/women_jacket_denim_thumb1.png',
        'assets/products/women_jacket_denim_thumb2.png'
      ],
      price: '$59.99',
      rating: 4.4,
      reviewCount: 88,
      category: 'Women',
      description: 'A versatile and timeless denim jacket, a must-have for any season.',
      longDescription: 'Complete your casual look with our classic denim jacket. Crafted from durable denim, it features a comfortable fit and traditional styling. Perfect for layering over dresses, t-shirts, or sweaters, making it a year-round wardrobe essential.',
      materials: '100% Cotton Denim',
      colors: [
        { name: 'Light Blue', hex: '#BFDBFE' },
        { name: 'Dark Blue', hex: '#1E3A8A' }
      ],
      availableSizes: ['S', 'M', 'L', 'XL'],
      relatedProductIds: [2, 5, 12]
    },
    {
      id: 7,
      name: 'Kids Graphic Tee - Space Explorer',
      image: 'assets/products/kids_tee_space.png',
      mainImage: 'assets/products/kids_tee_space.png',
      thumbnailImages: [
        'assets/products/kids_tee_space_thumb1.png',
        'assets/products/kids_tee_space_thumb2.png'
      ],
      price: '$19.99',
      rating: 4.8,
      reviewCount: 180,
      category: 'Kids',
      description: 'Soft cotton tee with a vibrant space explorer graphic, ideal for young adventurers.',
      longDescription: 'Blast off into fun with this super soft graphic tee! Featuring a cool space explorer design, it\'s perfect for kids who dream of the stars. Made from comfortable cotton, it\'s great for everyday wear and durable enough for all their adventures.',
      materials: '100% Cotton',
      colors: [
        { name: 'Navy', hex: '#1C3D5A' },
        { name: 'White', hex: '#FFFFFF' }
      ],
      availableSizes: ['XS', 'S', 'M', 'L'],
      relatedProductIds: [3, 8, 9]
    },
    {
      id: 8,
      name: 'Unisex Tracksuit Set',
      image: 'assets/products/unisex_tracksuit_grey.png',
      mainImage: 'assets/products/unisex_tracksuit_grey.png',
      thumbnailImages: [
        'assets/products/unisex_tracksuit_grey_thumb1.png',
        'assets/products/unisex_tracksuit_grey_thumb2.png'
      ],
      price: '$99.99',
      rating: 4.3,
      reviewCount: 60,
      category: 'Unisex',
      description: 'Comfortable and stylish tracksuit set, perfect for lounging or light activity.',
      longDescription: 'Our unisex tracksuit set offers ultimate comfort and a modern aesthetic. Made from a soft, durable fabric, it\'s ideal for a relaxed day at home or a casual outing. The minimalist design ensures versatility, suitable for all.',
      materials: '80% Cotton, 20% Polyester',
      colors: [
        { name: 'Grey', hex: '#808080' },
        { name: 'Black', hex: '#000000' },
        { name: 'Navy', hex: '#1C3D5A' }
      ],
      availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
      relatedProductIds: [1, 2, 4, 5]
    },
    {
      id: 9,
      name: 'Vintage Wash Hoodie',
      image: 'assets/products/men_hoodie_vintage.png',
      mainImage: 'assets/products/men_hoodie_vintage.png',
      thumbnailImages: [
        'assets/products/men_hoodie_vintage_thumb1.png',
        'assets/products/men_hoodie_vintage_thumb2.png'
      ],
      price: '$54.99',
      rating: 4.6,
      reviewCount: 110,
      category: 'Men',
      description: 'Soft and comfortable hoodie with a trendy vintage wash effect.',
      longDescription: 'Achieve a effortlessly cool look with our vintage wash hoodie. Its unique faded appearance gives it a worn-in, classic feel, while the plush interior provides warmth and comfort. Perfect for adding a laid-back vibe to your everyday style.',
      materials: '80% Cotton, 20% Polyester',
      colors: [
        { name: 'Charcoal', hex: '#36454F' },
        { name: 'Faded Black', hex: '#28282B' }
      ],
      availableSizes: ['S', 'M', 'L', 'XL'],
      relatedProductIds: [1, 4, 8]
    },
    {
      id: 10,
      name: 'Sporty Cropped Top',
      image: 'assets/products/women_croptop_sporty.png',
      mainImage: 'assets/products/women_croptop_sporty.png',
      thumbnailImages: [
        'assets/products/women_croptop_sporty_thumb1.png',
        'assets/products/women_croptop_sporty_thumb2.png'
      ],
      price: '$24.99',
      rating: 4.2,
      reviewCount: 70,
      category: 'Women',
      description: 'Breathable and stretchy cropped top, ideal for workouts or casual wear.',
      longDescription: 'Stay cool and comfortable in our sporty cropped top. Designed with moisture-wicking fabric, it’s perfect for intense workouts or as a stylish everyday piece. The flattering cut and stretchy material provide freedom of movement and a sleek look.',
      materials: '85% Polyester, 15% Spandex',
      colors: [
        { name: 'Black', hex: '#000000' },
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Neon Pink', hex: '#FF69B4' }
      ],
      availableSizes: ['XS', 'S', 'M', 'L'],
      relatedProductIds: [2, 5, 6]
    }
  ];

  constructor() { }

  /**
   * Returns all products.
   * @returns An Observable of an array of Product objects.
   */
  getProducts(): Observable<Product[]> {
    return of(this.allProducts);
  }

  /**
   * Returns a single product by its ID.
   * @param id The ID of the product to retrieve.
   * @returns An Observable of a Product object or undefined if not found.
   */
  getProductById(id: number): Observable<Product | undefined> {
    const product = this.allProducts.find(p => p.id === id);
    return of(product);
  }

  /**
   * Returns an array of related products based on their IDs.
   * @param ids An array of product IDs to retrieve.
   * @returns An Observable of an array of Product objects.
   */
  getRelatedProducts(ids: number[]): Observable<Product[]> {
    const related = this.allProducts.filter(p => ids.includes(p.id));
    return of(related);
  }
}