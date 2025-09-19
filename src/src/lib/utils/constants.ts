export const ROLE_ROUTES = {
  customer: '/customer',
  waiter: '/waiter/dashboard',
  chef: '/chef/kitchen',
  admin: '/admin/dashboard',
  restaurant: '/restaurant/profile'
} as const;

export const ROLE_COLORS = {
  customer: '#3B82F6',
  waiter: '#10B981', 
  chef: '#F59E0B',
  admin: '#7C3AED',
  restaurant: '#0EA5E9'
} as const;

export const CATEGORIES = [
  'All',
  'Appetizers',
  'Mains',
  'Desserts',
  'Beverages'
] as const;

export const ZONES = [
  'Main Dining',
  'Patio',
  'Bar Area',
  'Private Rooms'
] as const;

export const INVENTORY_CATEGORIES = [
  'meat',
  'vegetables', 
  'sauces',
  'dairy',
  'grains',
  'spices'
] as const;