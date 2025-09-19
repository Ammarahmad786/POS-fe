import { Product, CartItem, Order, Reservation } from '@/types';

export interface CustomerState {
  cart: CartItem[];
  currentOrder?: Order;
  reservations: Reservation[];
}

export interface MenuFilters {
  category: string;
  search: string;
  sortBy: 'name' | 'price' | 'rating';
  sortOrder: 'asc' | 'desc';
}

export interface ReservationForm {
  date: Date;
  time: string;
  partySize: number;
  specialRequests?: string;
}