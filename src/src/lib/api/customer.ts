import { apiClient } from './http';
import { Product, Order, Reservation, LoyaltyProgram, PromoCode } from '@/types';

// Mock data for demo
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Truffle Pasta',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop',
    category: 'Mains',
    tags: ['pasta', 'truffle', 'vegetarian'],
    rating: 4.8,
    description: 'House-made pasta with black truffle, parmesan, and fresh herbs',
    available: true
  },
  {
    id: '2',
    name: 'Grilled Salmon',
    price: 28.99,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    category: 'Mains',
    tags: ['salmon', 'grilled', 'healthy'],
    rating: 4.7,
    description: 'Fresh Atlantic salmon with lemon herb butter and seasonal vegetables',
    available: true
  },
  {
    id: '3',
    name: 'Margherita Pizza',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
    category: 'Mains',
    tags: ['pizza', 'tomato', 'mozzarella'],
    rating: 4.6,
    description: 'Wood-fired pizza with San Marzano tomatoes, fresh mozzarella, and basil',
    available: true
  }
];

const mockRecommendations: Product[] = mockProducts.slice(0, 2);

const mockLoyalty: LoyaltyProgram = {
  points: 1250,
  tier: 'Gold',
  nextTierPoints: 500,
  rewards: [
    { id: '1', name: 'Free Appetizer', pointsCost: 200, description: 'Any appetizer on the menu' },
    { id: '2', name: 'Free Dessert', pointsCost: 150, description: 'Choice of house desserts' },
    { id: '3', name: '$10 Off', pointsCost: 500, description: '$10 off your next order' }
  ]
};

export const customerApi = {
  // Products
  getProducts: async (): Promise<Product[]> => {
    // Mock API call
    return new Promise(resolve => setTimeout(() => resolve(mockProducts), 500));
  },

  getProduct: async (id: string): Promise<Product> => {
    // Mock API call
    const product = mockProducts.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return new Promise(resolve => setTimeout(() => resolve(product), 300));
  },

  searchProducts: async (query: string): Promise<Product[]> => {
    const filtered = mockProducts.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
    return new Promise(resolve => setTimeout(() => resolve(filtered), 400));
  },

  // Recommendations
  getRecommendations: async (): Promise<Product[]> => {
    return new Promise(resolve => setTimeout(() => resolve(mockRecommendations), 300));
  },

  // Orders
  createOrder: async (orderData: Partial<Order>): Promise<Order> => {
    const order: Order = {
      id: Math.random().toString(36).substr(2, 9),
      ...orderData,
      status: 'placed',
      createdAt: new Date(),
      total: orderData.total || 0
    } as Order;
    return new Promise(resolve => setTimeout(() => resolve(order), 500));
  },

  getOrders: async (): Promise<Order[]> => {
    // Mock orders
    return new Promise(resolve => setTimeout(() => resolve([]), 400));
  },

  // Reservations
  createReservation: async (reservationData: Partial<Reservation>): Promise<Reservation> => {
    const reservation: Reservation = {
      id: Math.random().toString(36).substr(2, 9),
      ...reservationData,
      status: 'pending'
    } as Reservation;
    return new Promise(resolve => setTimeout(() => resolve(reservation), 600));
  },

  // Loyalty
  getLoyaltyProgram: async (): Promise<LoyaltyProgram> => {
    return new Promise(resolve => setTimeout(() => resolve(mockLoyalty), 300));
  },

  // Promo codes
  validatePromoCode: async (code: string): Promise<PromoCode> => {
    const mockPromo: PromoCode = {
      code: code.toUpperCase(),
      discount: 10,
      type: 'percentage',
      description: '10% off your order',
      isValid: code.toLowerCase() === 'save10'
    };
    return new Promise(resolve => setTimeout(() => resolve(mockPromo), 400));
  }
};