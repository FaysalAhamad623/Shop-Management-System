import { createContext, useContext, useReducer, useEffect } from 'react';

const ShopContext = createContext();

const initialState = {
  user: null,
  products: [],
  cart: [],
  categories: [
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'clothing', name: 'Clothing', icon: '👕' },
    { id: 'grocery', name: 'Grocery', icon: '🛒' },
    { id: 'furniture', name: 'Furniture', icon: '🪑' },
    { id: 'books', name: 'Books', icon: '📚' },
    { id: 'sports', name: 'Sports', icon: '⚽' },
  ],
  orders: [],
  loading: false,
  filters: {
    category: '',
    priceRange: [0, 1000],
    rating: 0,
    searchTerm: '',
  }
};

// Sample products data
const sampleProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "electronics",
    price: 999,
    originalPrice: 1099,
    image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg",
    rating: 4.8,
    reviews: 120,
    stock: 15,
    description: "Latest iPhone with A17 Pro chip and titanium design",
    features: ["A17 Pro Chip", "Titanium Design", "48MP Camera", "USB-C"],
    brand: "Apple"
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    category: "electronics",
    price: 899,
    originalPrice: 999,
    image: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg",
    rating: 4.7,
    reviews: 89,
    stock: 20,
    description: "Flagship Android phone with AI features",
    features: ["Snapdragon 8 Gen 3", "AI Camera", "120Hz Display", "5G"],
    brand: "Samsung"
  },
  {
    id: 3,
    name: "Nike Air Max 270",
    category: "clothing",
    price: 150,
    originalPrice: 180,
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    rating: 4.6,
    reviews: 45,
    stock: 30,
    description: "Comfortable running shoes with air cushioning",
    features: ["Air Max Technology", "Breathable Mesh", "Durable Sole", "Lightweight"],
    brand: "Nike"
  },
  {
    id: 4,
    name: "Organic Bananas",
    category: "grocery",
    price: 2.99,
    originalPrice: 3.49,
    image: "https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg",
    rating: 4.4,
    reviews: 234,
    stock: 50,
    description: "Fresh organic bananas, perfect for snacks",
    features: ["Organic", "Fresh", "Rich in Potassium", "1 kg pack"],
    brand: "FreshMart"
  },
  {
    id: 5,
    name: "Modern Sofa",
    category: "furniture",
    price: 799,
    originalPrice: 899,
    image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg",
    rating: 4.5,
    reviews: 67,
    stock: 8,
    description: "Comfortable 3-seater sofa with modern design",
    features: ["3-Seater", "Memory Foam", "Removable Covers", "Solid Wood Frame"],
    brand: "HomeStyle"
  },
  {
    id: 6,
    name: "Programming Book",
    category: "books",
    price: 45,
    originalPrice: 55,
    image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg",
    rating: 4.9,
    reviews: 156,
    stock: 25,
    description: "Complete guide to modern web development",
    features: ["500+ Pages", "Practical Examples", "Latest Technologies", "Beginner Friendly"],
    brand: "TechBooks"
  },
  {
    id: 7,
    name: "MacBook Pro 16",
    category: "electronics",
    price: 2399,
    originalPrice: 2499,
    image: "https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg",
    rating: 4.9,
    reviews: 89,
    stock: 12,
    description: "Powerful laptop for professionals",
    features: ["M3 Pro Chip", "16GB RAM", "512GB SSD", "Liquid Retina Display"],
    brand: "Apple"
  },
  {
    id: 8,
    name: "Wireless Headphones",
    category: "electronics",
    price: 299,
    originalPrice: 349,
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
    rating: 4.7,
    reviews: 201,
    stock: 35,
    description: "Premium noise-cancelling headphones",
    features: ["Active Noise Cancelling", "30hr Battery", "Wireless", "Premium Sound"],
    brand: "AudioTech"
  }
];

function shopReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, { ...action.payload, id: Date.now() }]
      };
    
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id ? action.payload : product
        )
      };
    
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload)
      };
    
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload]
      };
    
    default:
      return state;
  }
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, initialState);

  useEffect(() => {
    // Initialize with sample data
    dispatch({ type: 'SET_PRODUCTS', payload: sampleProducts });
    
    // Load user from localStorage
    const savedUser = localStorage.getItem('shopUser');
    if (savedUser) {
      dispatch({ type: 'SET_USER', payload: JSON.parse(savedUser) });
    }

    // Load cart from localStorage
    const savedCart = localStorage.getItem('shopCart');
    if (savedCart) {
      const cartItems = JSON.parse(savedCart);
      cartItems.forEach(item => {
        dispatch({ type: 'ADD_TO_CART', payload: item });
      });
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('shopCart', JSON.stringify(state.cart));
  }, [state.cart]);

  const login = (userData) => {
    dispatch({ type: 'SET_USER', payload: userData });
    localStorage.setItem('shopUser', JSON.stringify(userData));
  };

  const logout = () => {
    dispatch({ type: 'SET_USER', payload: null });
    localStorage.removeItem('shopUser');
  };

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id: productId, quantity } });
    }
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const setFilters = (filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const addProduct = (product) => {
    dispatch({ type: 'ADD_PRODUCT', payload: product });
  };

  const updateProduct = (product) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: product });
  };

  const deleteProduct = (productId) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: productId });
  };

  const addOrder = (order) => {
    dispatch({ type: 'ADD_ORDER', payload: order });
  };

  const getCartTotal = () => {
    return state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return state.cart.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    ...state,
    login,
    logout,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    setFilters,
    addProduct,
    updateProduct,
    deleteProduct,
    addOrder,
    getCartTotal,
    getCartItemsCount,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};