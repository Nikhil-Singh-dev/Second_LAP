interface AppState {
  products: Product[];
  cart: CartItem[];
  user: User | null;
  filters: FilterState;
  searchQuery: string;
  isLoading: boolean;
  orders: Order[];
  notifications: Notification[];
  wishlist: string[];
  compareList: string[];
  currentPage: number;
  itemsPerPage: number;
  isAuthenticated: boolean;
}
export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: string;
}
export interface Product {
  id: string;
  name: string;
  brand: string;
  model: string;
  price: number;
  originalPrice: number;
  discount: number;
  grade: 'Grade A' | 'Grade B' | 'Certified Refurbished' | 'Like New';
  condition: string;
  images: string[];
  specifications: {
    processor: string;
    ram: string;
    storage: string;
    graphics: string;
    display: string;
    batteryHealth: number;
    os: string;
    ports: string[];
    weight: string;
    dimensions: string;
  };
  seller: {
    id: string;
    name: string;
    rating: number;
    verified: boolean;
    totalSales: number;
    responseTime: string;
  };
  rating: number;
  reviewCount: number;
  warranty: {
    duration: string;
    type: string;
    coverage: string[];
  };
  shipping: {
    free: boolean;
    days: string;
    cost?: number;
  };
  inStock: boolean;
  stockCount: number;
  featured: boolean;
  createdAt: string;
  category: string;
  tags: string[];
  description: string;
}



export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isSeller: boolean;
  verified: boolean;
  joinedAt: string;
  address?: Address;
  preferences: UserPreferences;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
 }

export interface UserPreferences {
  currency: string;
  notifications: boolean;
  newsletter: boolean;
  theme: 'light' | 'dark';
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  productId: string;
  rating: number;
  title: string;
  content: string;
  images?: string[];
  verified: boolean;
  helpful: number;
  createdAt: string;
  pros: string[];
  cons: string[];
}

export interface FilterState {
  brands: string[];
  priceRange: [number, number];
  grades: string[];
  processors: string[];
  ramSizes: string[];
  storageTypes: string[];
  minRating: number;
  inStockOnly: boolean;
  categories: string[];
  batteryHealth: number;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: string;
  trackingNumber?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'order' | 'promotion' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}


export interface Laptop {
  id: string;
  title: string;
  brand: string;
  model: string;
  price: number;
  originalPrice?: number;
  condition: 'Excellent' | 'Good' | 'Fair';
  year: number;
  processor: string;
  ram: string;
  storage: string;
  graphics: string;
  screenSize: string;
  images: string[];
  description: string;
  seller: {
    name: string;
    rating: number;
    reviews: number;
  };
  location: string;
  features: string[];
  isVerified: boolean;
  createdAt: string;
}

export const laptops: Laptop[] = [
  {
    id: '1',
    title: 'MacBook Pro 13" M1 - Excellent Condition',
    brand: 'Apple',
    model: 'MacBook Pro 13"',
    price: 899,
    originalPrice: 1299,
    condition: 'Excellent',
    year: 2021,
    processor: 'Apple M1',
    ram: '8GB',
    storage: '256GB SSD',
    graphics: 'Apple M1 8-core GPU',
    screenSize: '13.3"',
    images: [
      'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Barely used MacBook Pro in excellent condition. Perfect for students and professionals. All original accessories included.',
    seller: {
      name: 'Sarah Johnson',
      rating: 4.9,
      reviews: 45
    },
    location: 'San Francisco, CA',
    features: ['Touch Bar', 'Touch ID', 'Backlit Keyboard', 'Force Touch Trackpad'],
    isVerified: true,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Dell XPS 15 - Gaming Ready',
    brand: 'Dell',
    model: 'XPS 15',
    price: 1299,
    originalPrice: 1899,
    condition: 'Good',
    year: 2022,
    processor: 'Intel Core i7-12700H',
    ram: '16GB',
    storage: '512GB SSD',
    graphics: 'NVIDIA RTX 3050 Ti',
    screenSize: '15.6"',
    images: [
      'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4050297/pexels-photo-4050297.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Powerful laptop perfect for gaming and creative work. Minor wear on corners but fully functional.',
    seller: {
      name: 'Mike Chen',
      rating: 4.7,
      reviews: 32
    },
    location: 'Austin, TX',
    features: ['4K Display', 'Thunderbolt 4', 'Wi-Fi 6E', 'Fingerprint Reader'],
    isVerified: true,
    createdAt: '2024-01-10'
  },
  {
    id: '3',
    title: 'ThinkPad X1 Carbon - Business Laptop',
    brand: 'Lenovo',
    model: 'ThinkPad X1 Carbon',
    price: 749,
    originalPrice: 1199,
    condition: 'Good',
    year: 2021,
    processor: 'Intel Core i5-1135G7',
    ram: '8GB',
    storage: '256GB SSD',
    graphics: 'Intel Iris Xe',
    screenSize: '14"',
    images: [
      'https://images.pexels.com/photos/574077/pexels-photo-574077.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Ultra-lightweight business laptop with excellent keyboard. Some minor scratches but great performance.',
    seller: {
      name: 'David Park',
      rating: 4.8,
      reviews: 28
    },
    location: 'Seattle, WA',
    features: ['Carbon Fiber Body', 'TrackPoint', 'Rapid Charge', 'Dolby Atmos'],
    isVerified: false,
    createdAt: '2024-01-08'
  },
  {
    id: '4',
    title: 'HP Spectre x360 - 2-in-1 Convertible',
    brand: 'HP',
    model: 'Spectre x360',
    price: 999,
    originalPrice: 1399,
    condition: 'Excellent',
    year: 2022,
    processor: 'Intel Core i7-1255U',
    ram: '16GB',
    storage: '512GB SSD',
    graphics: 'Intel Iris Xe',
    screenSize: '13.5"',
    images: [
      'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Versatile 2-in-1 laptop with touchscreen. Includes HP Pen. Perfect for creative professionals.',
    seller: {
      name: 'Emma Rodriguez',
      rating: 4.9,
      reviews: 52
    },
    location: 'Miami, FL',
    features: ['360° Hinge', 'Touchscreen', 'HP Pen Included', 'Bang & Olufsen Audio'],
    isVerified: true,
    createdAt: '2024-01-05'
  },
  {
    id: '5',
    title: 'ASUS ROG Strix - Gaming Beast',
    brand: 'ASUS',
    model: 'ROG Strix G15',
    price: 1199,
    originalPrice: 1699,
    condition: 'Good',
    year: 2022,
    processor: 'AMD Ryzen 7 5800H',
    ram: '16GB',
    storage: '1TB SSD',
    graphics: 'NVIDIA RTX 3060',
    screenSize: '15.6"',
    images: [
      'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3765871/pexels-photo-3765871.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'High-performance gaming laptop with RGB lighting. Some wear on WASD keys but excellent gaming performance.',
    seller: {
      name: 'Alex Turner',
      rating: 4.6,
      reviews: 19
    },
    location: 'Phoenix, AZ',
    features: ['144Hz Display', 'RGB Keyboard', 'Advanced Cooling', 'Aura Sync'],
    isVerified: true,
    createdAt: '2024-01-03'
  },
  {
    id: '6',
    title: 'Surface Laptop 4 - Sleek and Portable',
    brand: 'Microsoft',
    model: 'Surface Laptop 4',
    price: 849,
    originalPrice: 1299,
    condition: 'Excellent',
    year: 2021,
    processor: 'AMD Ryzen 5 4680U',
    ram: '8GB',
    storage: '256GB SSD',
    graphics: 'AMD Radeon Graphics',
    screenSize: '13.5"',
    images: [
      'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/574077/pexels-photo-574077.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Beautiful laptop with premium build quality. Alcantara keyboard deck feels amazing.',
    seller: {
      name: 'Jessica Kim',
      rating: 4.8,
      reviews: 41
    },
    location: 'Portland, OR',
    features: ['Alcantara Fabric', 'PixelSense Display', 'Omnisonic Speakers', 'Fast Charging'],
    isVerified: true,
    createdAt: '2024-01-01'
  }
];