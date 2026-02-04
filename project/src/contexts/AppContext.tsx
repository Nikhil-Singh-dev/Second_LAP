import React, { useState, createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import {CartItem, Product, User, FilterState, Order, Notification } from '../types/index';








// interface AppContextType {
//   isAuthModalOpen: boolean;
//   authMode: 'signin' | 'signup';
//   currentPage: string;
//   openAuthModal: (mode: 'signin' | 'signup') => void;
//   closeAuthModal: () => void;
//   switchAuthMode: (mode: 'signin' | 'signup') => void;
//   setCurrentPage: (page: string) => void;
//   navigateToPage: (page: string, isAuthenticated: boolean) => void;
// }

// const AppContext = createContext<AppContextType | undefined>(undefined);

// export function useApp() {
//   const context = useContext(AppContext);
//   if (context === undefined) {
//     throw new Error('useApp must be used within an AppProvider');
//   }
//   return context;
// }

// interface AppProviderProps {
//   children: React.ReactNode;
// }

// export function AppProviderProps({ children }: AppProviderProps) {
  // const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  // const [currentPage, setCurrentPageState] = useState('home');

  

  // const closeAuthModal = () => {
  //   setIsAuthModalOpen(false);
  // };

  // const switchAuthMode = (mode: 'signin' | 'signup') => {
  //   setAuthMode(mode);
  // };

  // const setCurrentPage = (page: string) => {
  //   setCurrentPageState(page);
  // };

  // const navigateToPage = (page: string, isAuthenticated: boolean) => {
  //   if (page === 'home' || page === 'about') {
  //     if (!isAuthenticated) {
        // User is not authenticated, show sign in modal
    //     openAuthModal('signin');
    //     return;
    //   }
    // }
    // User is authenticated or accessing public pages
  //   setCurrentPage(page);
  // };

  // const value: AppContextType = {
  //   isAuthModalOpen,
  //   authMode,
  //   currentPage,
  //   openAuthModal,
  //   closeAuthModal,
  //   switchAuthMode,
  //   setCurrentPage,
  //   navigateToPage
  // };

 
// }










interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}



const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(cartItem => cartItem.product.id === item.product.id);
      if (existingItem) {
        return prevItems.map(cartItem =>
          cartItem.product.id === item.product.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.product.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.product.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

const getTotalPrice = () => {
  return cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
};

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};


// export interface Product {
//   id: string;
//   name: string;
//   brand: string;
//   model: string;
//   price: number;
//   originalPrice: number;
//   discount: number;
//   grade: 'Grade A' | 'Grade B' | 'Certified Refurbished' | 'Like New';
//   condition: string;
//   images: string[];
//   specifications: {
//     processor: string;
//     ram: string;
//     storage: string;
//     graphics: string;
//     display: string;
//     batteryHealth: number;
//     os: string;
//     ports: string[];
//     weight: string;
//     dimensions: string;
//   };
//   seller: {
//     id: string;
//     name: string;
//     rating: number;
//     verified: boolean;
//     totalSales: number;
//     responseTime: string;
//   };
//   rating: number;
//   reviewCount: number;
//   warranty: {
//     duration: string;
//     type: string;
//     coverage: string[];
//   };
//   shipping: {
//     free: boolean;
//     days: string;
//     cost?: number;
//   };
//   inStock: boolean;
//   stockCount: number;
//   featured: boolean;
//   createdAt: string;
//   category: string;
//   tags: string[];
//   description: string;
// }

// export interface CartItem {
//   id: string;
//   title: string;
//   price: number;
//   image: string;
//   brand: string;
//   model: string;
//   quantity: number;
//   product: string;
// }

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

type AppAction = 
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_FILTERS'; payload: Partial<FilterState> }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'ADD_TO_WISHLIST'; payload: string }
  | { type: 'REMOVE_FROM_WISHLIST'; payload: string }
  | { type: 'ADD_TO_COMPARE'; payload: string }
  | { type: 'REMOVE_FROM_COMPARE'; payload: string }
  | { type: 'CLEAR_COMPARE' }
  | { type: 'SET_ORDERS'; payload: Order[] }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'SET_NOTIFICATIONS'; payload: Notification[] }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'LOGIN'; payload: User }
  | { type: 'SignOut' };






const initialState: AppState = {
  products: [],
  cart: [],
  user: null,
  filters: {
    brands: [],
    priceRange: [0, 5000],
    grades: [],
    processors: [],
    ramSizes: [],
    storageTypes: [],
    minRating: 0,
    inStockOnly: false,
    categories: [],
    batteryHealth: 0,
    sortBy: 'featured',
  },
  searchQuery: '',
  isLoading: false,
  orders: [],
  notifications: [],
  wishlist: [],
  compareList: [],
  currentPage: 1,
  itemsPerPage: 12,
  isAuthenticated: false,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.product.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { 
          product: action.payload, 
          quantity: 1, 
          addedAt: new Date().toISOString() 
        }],
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.product.id !== action.payload),
      };
    
    case 'UPDATE_CART_QUANTITY':
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter(item => item.product.id !== action.payload.productId),
        };
      }
      return {
        ...state,
        cart: state.cart.map(item =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthenticated: true };
    
      case 'SignOut':
  return {
    ...state,
    user: null,
    isAuthenticated: false,
    cart: [],
    wishlist: [],
    orders: [],
    notifications: [],
  };
    
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload, currentPage: 1 };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'ADD_TO_WISHLIST':
      if (!state.wishlist.includes(action.payload)) {
        return { ...state, wishlist: [...state.wishlist, action.payload] };
      }
      return state;
    
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(id => id !== action.payload),
      };
    
    case 'ADD_TO_COMPARE':
      if (!state.compareList.includes(action.payload) && state.compareList.length < 3) {
        return { ...state, compareList: [...state.compareList, action.payload] };
      }
      return state;
    
    case 'REMOVE_FROM_COMPARE':
      return {
        ...state,
        compareList: state.compareList.filter(id => id !== action.payload),
      };
    
    case 'CLEAR_COMPARE':
      return { ...state, compareList: [] };
    
    case 'SET_ORDERS':
      return { ...state, orders: action.payload };
    
    case 'ADD_ORDER':
      return { ...state, orders: [action.payload, ...state.orders] };
    
    case 'SET_NOTIFICATIONS':
      return { ...state, notifications: action.payload };
    
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(notif =>
          notif.id === action.payload ? { ...notif, read: true } : notif
        ),
      };
    
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedWishlist = localStorage.getItem('wishlist');
    const savedUser = localStorage.getItem('user');
    
    if (savedCart) {
      try {
        const cart = JSON.parse(savedCart);
        cart.forEach((item: CartItem) => {
          dispatch({ type: 'ADD_TO_CART', payload: item.product });
        });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
    
    if (savedWishlist) {
      try {
        const wishlist = JSON.parse(savedWishlist);
        wishlist.forEach((productId: string) => {
          dispatch({ type: 'ADD_TO_WISHLIST', payload: productId });
        });
      } catch (error) {
        console.error('Error loading wishlist from localStorage:', error);
      }
    }
    
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ type: 'LOGIN', payload: user });
      } catch (error) {
        console.error('Error loading user from localStorage:', error);
      }
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart));
  }, [state.cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
  }, [state.wishlist]);

  useEffect(() => {
    if (state.user) {
      localStorage.setItem('user', JSON.stringify(state.user));
    } else {
      localStorage.removeItem('user');
    }
  }, [state.user]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};



export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};