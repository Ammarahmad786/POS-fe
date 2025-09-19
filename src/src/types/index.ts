// Shared Types
export type UserRole = 'customer' | 'waiter' | 'chef' | 'admin' | 'restaurant';
export type OrderStatus = 'placed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
export type TableStatus = 'free' | 'seated' | 'served';
export type ChefOrderStatus = 'new' | 'in_progress' | 'ready';
export type DishStatus = 'not_started' | 'cooking' | 'ready';
export type InventoryStatus = 'safe' | 'low' | 'critical';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  tags: string[];
  rating: number;
  description: string;
  available: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  status: OrderStatus;
  tableNumber?: number;
  total: number;
  createdAt: Date;
  estimatedTime?: number;
  type: 'dine-in' | 'takeout' | 'delivery';
}

export interface Table {
  id: string;
  number: number;
  zone: string;
  capacity: number;
  status: TableStatus;
  orderId?: string;
}

export interface ChefOrder {
  id: string;
  tableNumber: number;
  items: ChefDish[];
  status: ChefOrderStatus;
  createdAt: Date;
  estimatedTime: number;
  priority: 'normal' | 'high';
  allergens: string[];
  notes?: string;
}

export interface ChefDish {
  id: string;
  name: string;
  status: DishStatus;
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  allergens: string[];
  notes?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'meat' | 'vegetables' | 'sauces' | 'dairy' | 'grains' | 'spices';
  currentQuantity: number;
  threshold: number;
  unit: string;
  vendor: string;
  status: InventoryStatus;
  lastUpdated: Date;
}

export interface Notification {
  id: string;
  type: 'new_order' | 'order_ready' | 'table_request';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  orderId?: string;
  tableNumber?: number;
}

export interface Customization {
  id: string;
  name: string;
  options: string[];
  required: boolean;
  type: 'single' | 'multiple';
}

export interface Reservation {
  id: string;
  date: Date;
  time: string;
  partySize: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  specialRequests?: string;
}

export interface LoyaltyProgram {
  points: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  nextTierPoints: number;
  rewards: Array<{
    id: string;
    name: string;
    pointsCost: number;
    description: string;
  }>;
}

export interface PromoCode {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  description: string;
  isValid: boolean;
}

// Color scheme for roles
export const roleColors = {
  customer: '#3B82F6',
  waiter: '#10B981', 
  chef: '#F59E0B',
  admin: '#7C3AED',
  restaurant: '#0EA5E9'
};