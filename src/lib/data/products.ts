export interface ProductColor {
  name: string;
  value: string;
  hex: string;
}

export interface ProductSize {
  name: string;
  value: string;
  inStock: boolean;
}

export interface ProductSpecification {
  [key: string]: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isOnSale?: boolean;
  discount?: number;
  category: string;
  brand: string;
  colors: ProductColor[];
  sizes: ProductSize[];
  features: string[];
  specifications: ProductSpecification;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Nike Air Max 270",
    price: 129.99,
    originalPrice: 159.99,
    description: "The Nike Air Max 270 delivers unrivaled comfort with its iconic Air unit, providing all-day cushioning. The breathable mesh upper and padded collar ensure a secure, comfortable fit while the rubber outsole offers durable traction.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=600&fit=crop&crop=center",
    ],
    rating: 4.5,
    reviewCount: 128,
    isNew: true,
    isOnSale: true,
    discount: 19,
    category: "Running",
    brand: "Nike",
    colors: [
      { name: "Black", value: "black", hex: "#000000" },
      { name: "White", value: "white", hex: "#FFFFFF" },
      { name: "Red", value: "red", hex: "#FF0000" },
      { name: "Blue", value: "blue", hex: "#0000FF" },
    ],
    sizes: [
      { name: "US 7", value: "7", inStock: true },
      { name: "US 8", value: "8", inStock: true },
      { name: "US 9", value: "9", inStock: true },
      { name: "US 10", value: "10", inStock: true },
      { name: "US 11", value: "11", inStock: false },
      { name: "US 12", value: "12", inStock: true },
    ],
    features: [
      "Air Max 270 Air unit for maximum cushioning",
      "Breathable mesh upper",
      "Padded collar and tongue",
      "Rubber outsole with durable traction",
      "Lightweight construction",
      "True to size fit",
    ],
    specifications: {
      "Upper Material": "Mesh and synthetic",
      "Midsole": "Foam with Air Max 270 unit",
      "Outsole": "Rubber",
      "Weight": "10.6 oz (300g)",
      "Drop": "10mm",
      "Terrain": "Road, Track",
    },
  },
  {
    id: "2",
    name: "Adidas Ultraboost 22",
    price: 179.99,
    description: "Experience the ultimate in running comfort with the Adidas Ultraboost 22. Featuring responsive Boost midsole technology and a Primeknit upper that adapts to your foot for a personalized fit.",
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=600&fit=crop&crop=center",
    ],
    rating: 4.8,
    reviewCount: 89,
    category: "Running",
    brand: "Adidas",
    colors: [
      { name: "White", value: "white", hex: "#FFFFFF" },
      { name: "Black", value: "black", hex: "#000000" },
      { name: "Blue", value: "blue", hex: "#0066CC" },
    ],
    sizes: [
      { name: "US 8", value: "8", inStock: true },
      { name: "US 9", value: "9", inStock: true },
      { name: "US 10", value: "10", inStock: true },
      { name: "US 11", value: "11", inStock: true },
    ],
    features: [
      "Responsive Boost midsole",
      "Primeknit upper",
      "Continental™ Rubber outsole",
      "Linear Energy Push system",
      "Heel counter for stability",
      "Reflective details",
    ],
    specifications: {
      "Upper Material": "Primeknit",
      "Midsole": "Boost",
      "Outsole": "Continental™ Rubber",
      "Weight": "11.1 oz (315g)",
      "Drop": "10mm",
      "Terrain": "Road",
    },
  },
  {
    id: "3",
    name: "Converse Chuck Taylor All Star",
    price: 59.99,
    description: "The iconic Converse Chuck Taylor All Star is a timeless classic that never goes out of style. Perfect for everyday wear with its durable canvas upper and comfortable rubber sole.",
    images: [
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=600&fit=crop&crop=center",
    ],
    rating: 4.3,
    reviewCount: 256,
    category: "Casual",
    brand: "Converse",
    colors: [
      { name: "White", value: "white", hex: "#FFFFFF" },
      { name: "Black", value: "black", hex: "#000000" },
      { name: "Navy", value: "navy", hex: "#000080" },
      { name: "Red", value: "red", hex: "#FF0000" },
    ],
    sizes: [
      { name: "US 6", value: "6", inStock: true },
      { name: "US 7", value: "7", inStock: true },
      { name: "US 8", value: "8", inStock: true },
      { name: "US 9", value: "9", inStock: true },
      { name: "US 10", value: "10", inStock: true },
      { name: "US 11", value: "11", inStock: true },
      { name: "US 12", value: "12", inStock: true },
    ],
    features: [
      "Classic canvas upper",
      "Durable rubber sole",
      "Iconic star logo",
      "Comfortable fit",
      "Timeless design",
      "Versatile styling",
    ],
    specifications: {
      "Upper Material": "Canvas",
      "Sole": "Rubber",
      "Closure": "Lace-up",
      "Style": "Low-top",
      "Origin": "Made in USA",
      "Care": "Machine washable",
    },
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find(product => product.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(product => product.category.toLowerCase() === category.toLowerCase());
}

export function getFeaturedProducts(): Product[] {
  return products.filter(product => product.isNew || product.isOnSale);
}
