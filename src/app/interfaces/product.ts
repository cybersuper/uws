// src/app/interfaces/product.ts
export interface Product {
  id: number;
  name: string;
  image: string; // This might be the main image for showcase, or remove if mainImage is preferred
  price: string;
  rating: number;
  originalPrice?: string; // <--- CHANGE THIS: Allow 'null'
  discount?: string;     // <--- CHANGE THIS: Allow 'null'
  // --- ENSURE THESE PROPERTIES ARE PRESENT ---
  category?: string;
  mainImage?: string; // Add this if it's not there
  thumbnailImages?: string[]; // <--- THIS IS THE KEY ONE! Add this.
  reviewCount?: number;
  description?: string;
  longDescription?: string;
  materials?: string;
  colors?: { name: string, hex: string }[];
  availableSizes?: string[];
  relatedProductIds?: number[];
  // --- END OF NEW PROPERTIES ---
}