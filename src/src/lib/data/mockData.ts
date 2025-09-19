import { Product, Table, Order, ChefOrder, InventoryItem, Notification, Customization, Reservation, LoyaltyProgram, PromoCode } from '@/types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1681567604770-0dc826c870ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBwaXp6YSUyMGZvb2R8ZW58MXx8fHwxNzU4MjE3MTI5fDA&ixlib=rb-4.1.0&q=80&w=400',
    category: 'Pizza',
    tags: ['vegetarian'],
    rating: 4.5,
    description: 'Fresh tomatoes, mozzarella, basil on our signature wood-fired crust',
    available: true
  },
  {
    id: '2',
    name: 'Pepperoni Pizza',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1681567604770-0dc826c870ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBwaXp6YSUyMGZvb2R8ZW58MXx8fHwxNzU4MjE3MTI5fDA&ixlib=rb-4.1.0&q=80&w=400',
    category: 'Pizza',
    tags: ['spicy'],
    rating: 4.7,
    description: 'Classic pepperoni with mozzarella cheese',
    available: true
  },
  {
    id: '3',
    name: 'Caesar Salad',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1555057949-7e4a30956f1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwc2FsYWQlMjByZXN0YXVyYW50fGVufDF8fHx8MTc1ODI3NzAzN3ww&ixlib=rb-4.1.0&q=80&w=400',
    category: 'Salads',
    tags: ['healthy'],
    rating: 4.2,
    description: 'Crisp romaine, parmesan, croutons with house Caesar dressing',
    available: true
  },
  {
    id: '4',
    name: 'Classic Burger',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1619810816144-68dbc1f695e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGJ1cmdlciUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzU4Mjc3MDMzfDA&ixlib=rb-4.1.0&q=80&w=400',
    category: 'Burgers',
    tags: ['popular'],
    rating: 4.6,
    description: 'Beef patty with lettuce, tomato, onion, and our special sauce',
    available: true
  },
  {
    id: '5',
    name: 'Spaghetti Carbonara',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1749169337822-d875fd6f4c9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGl0YWxpYW4lMjBmb29kfGVufDF8fHx8MTc1ODI0MTk5MXww&ixlib=rb-4.1.0&q=80&w=400',
    category: 'Pasta',
    tags: ['popular'],
    rating: 4.8,
    description: 'Classic Italian pasta with eggs, cheese, pancetta, and black pepper',
    available: true
  },
  {
    id: '6',
    name: 'Chocolate Cake',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1751125134100-29b16243f196?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZSUyMGNob2NvbGF0ZXxlbnwxfHx8fDE3NTgxODc3ODh8MA&ixlib=rb-4.1.0&q=80&w=400',
    category: 'Desserts',
    tags: ['sweet'],
    rating: 4.4,
    description: 'Rich chocolate cake with chocolate ganache frosting',
    available: true
  }
];

export const mockCustomizations: { [key: string]: Customization[] } = {
  '1': [
    { id: 'size', name: 'Size', options: ['Small', 'Medium', 'Large'], required: true, type: 'single' },
    { id: 'toppings', name: 'Extra Toppings', options: ['Extra Cheese', 'Mushrooms', 'Olives'], required: false, type: 'multiple' }
  ],
  '4': [
    { id: 'patty', name: 'Patty', options: ['Beef', 'Chicken', 'Veggie'], required: true, type: 'single' },
    { id: 'cheese', name: 'Cheese', options: ['Cheddar', 'Swiss', 'Blue Cheese'], required: false, type: 'single' }
  ]
};

export const mockLoyaltyProgram = {
  points: 1250,
  tiers: [
    { name: 'Bronze', minPoints: 0, maxPoints: 499, discount: 5, color: '#CD7F32' },
    { name: 'Silver', minPoints: 500, maxPoints: 999, discount: 10, color: '#C0C0C0' },
    { name: 'Gold', minPoints: 1000, maxPoints: 1999, discount: 15, color: '#FFD700' },
    { name: 'Platinum', minPoints: 2000, discount: 20, color: '#E5E4E2' }
  ],
  rewards: [
    { id: '1', name: 'Free Appetizer', pointsCost: 500, description: 'Any appetizer under $10' },
    { id: '2', name: 'Free Dessert', pointsCost: 300, description: 'Any dessert from our menu' },
    { id: '3', name: '10% Off Order', pointsCost: 800, description: 'Valid on your next order' }
  ]
};

export const mockPromoCode: PromoCode = {
  code: 'SAVE20',
  discount: 20,
  type: 'percentage',
  description: '20% off your order',
  isValid: true
};

export const mockReservations: Reservation[] = [
  {
    id: 'RES001',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    time: '7:00 PM',
    partySize: 4,
    status: 'confirmed',
    specialRequests: 'Window table preferred'
  }
];

export const mockTables: Table[] = [
  { id: '1', number: 1, zone: 'A', capacity: 2, status: 'free' },
  { id: '2', number: 2, zone: 'A', capacity: 4, status: 'seated' },
  { id: '3', number: 3, zone: 'B', capacity: 6, status: 'served' },
  { id: '4', number: 4, zone: 'B', capacity: 2, status: 'free' },
  { id: '5', number: 5, zone: 'A', capacity: 6, status: 'free' },
  { id: '6', number: 6, zone: 'B', capacity: 4, status: 'seated' },
  { id: '7', number: 7, zone: 'C', capacity: 2, status: 'free' },
  { id: '8', number: 8, zone: 'C', capacity: 4, status: 'free' }
];

export const mockOrders: Order[] = [
  {
    id: 'ORD001',
    items: [
      { ...mockProducts[0], quantity: 2, notes: 'Extra cheese' },
      { ...mockProducts[2], quantity: 1 }
    ],
    status: 'placed',
    tableNumber: 2,
    total: 46.97,
    createdAt: new Date(Date.now() - 15 * 60000), // 15 minutes ago
    estimatedTime: 25,
    type: 'dine-in'
  },
  {
    id: 'ORD002',
    items: [
      { ...mockProducts[1], quantity: 1 },
      { ...mockProducts[2], quantity: 2 }
    ],
    status: 'preparing',
    tableNumber: 6,
    total: 45.97,
    createdAt: new Date(Date.now() - 8 * 60000), // 8 minutes ago
    estimatedTime: 15,
    type: 'dine-in'
  },
  {
    id: 'ORD003',
    items: [
      { ...mockProducts[0], quantity: 1 }
    ],
    status: 'ready',
    tableNumber: 3,
    total: 16.99,
    createdAt: new Date(Date.now() - 25 * 60000), // 25 minutes ago
    estimatedTime: 20,
    type: 'dine-in'
  }
];

export const mockChefOrders: ChefOrder[] = [
  {
    id: 'ORD001',
    tableNumber: 2,
    status: 'new',
    createdAt: new Date(Date.now() - 5 * 60000),
    estimatedTime: 25,
    priority: 'normal',
    allergens: ['gluten'],
    items: [
      {
        id: 'DISH001',
        name: 'Margherita Pizza',
        status: 'not_started',
        ingredients: ['Pizza dough', 'Tomato sauce', 'Fresh mozzarella', 'Fresh basil'],
        instructions: ['Preheat oven to 450°F', 'Roll out dough', 'Spread sauce', 'Add cheese', 'Bake 12-15 minutes'],
        prepTime: 15,
        allergens: ['gluten', 'dairy'],
        notes: 'Extra cheese requested'
      },
      {
        id: 'DISH002',
        name: 'Caesar Salad',
        status: 'not_started',
        ingredients: ['Romaine lettuce', 'Parmesan cheese', 'Croutons', 'Caesar dressing'],
        instructions: ['Chop lettuce', 'Add dressing', 'Toss with cheese', 'Top with croutons'],
        prepTime: 5,
        allergens: ['dairy', 'eggs'],
      }
    ]
  },
  {
    id: 'ORD002',
    tableNumber: 5,
    status: 'in_progress',
    createdAt: new Date(Date.now() - 12 * 60000),
    estimatedTime: 18,
    priority: 'high',
    allergens: ['nuts'],
    items: [
      {
        id: 'DISH003',
        name: 'Pepperoni Pizza',
        status: 'cooking',
        ingredients: ['Pizza dough', 'Tomato sauce', 'Mozzarella', 'Pepperoni'],
        instructions: ['Preheat oven to 450°F', 'Roll out dough', 'Spread sauce', 'Add cheese and pepperoni', 'Bake 12-15 minutes'],
        prepTime: 15,
        allergens: ['gluten', 'dairy'],
      }
    ]
  },
  {
    id: 'ORD003',
    tableNumber: 8,
    status: 'ready',
    createdAt: new Date(Date.now() - 20 * 60000),
    estimatedTime: 12,
    priority: 'normal',
    allergens: [],
    items: [
      {
        id: 'DISH004',
        name: 'Greek Salad',
        status: 'ready',
        ingredients: ['Mixed greens', 'Feta cheese', 'Olives', 'Tomatoes', 'Red onion'],
        instructions: ['Chop vegetables', 'Add feta and olives', 'Dress with olive oil and vinegar'],
        prepTime: 8,
        allergens: ['dairy'],
      }
    ]
  }
];

export const mockInventoryItems: InventoryItem[] = [
  {
    id: 'INV001',
    name: 'Tomatoes',
    category: 'vegetables',
    currentQuantity: 15,
    threshold: 20,
    unit: 'lbs',
    vendor: 'Fresh Farm Co',
    status: 'low',
    lastUpdated: new Date(Date.now() - 2 * 60 * 60000)
  },
  {
    id: 'INV002',
    name: 'Mozzarella Cheese',
    category: 'dairy',
    currentQuantity: 5,
    threshold: 10,
    unit: 'lbs',
    vendor: 'Dairy Direct',
    status: 'critical',
    lastUpdated: new Date(Date.now() - 1 * 60 * 60000)
  },
  {
    id: 'INV003',
    name: 'Pizza Dough',
    category: 'grains',
    currentQuantity: 25,
    threshold: 15,
    unit: 'portions',
    vendor: 'Bakery Supply',
    status: 'safe',
    lastUpdated: new Date(Date.now() - 30 * 60000)
  },
  {
    id: 'INV004',
    name: 'Olive Oil',
    category: 'sauces',
    currentQuantity: 2,
    threshold: 5,
    unit: 'bottles',
    vendor: 'Mediterranean Imports',
    status: 'critical',
    lastUpdated: new Date(Date.now() - 45 * 60000)
  },
  {
    id: 'INV005',
    name: 'Ground Beef',
    category: 'meat',
    currentQuantity: 12,
    threshold: 8,
    unit: 'lbs',
    vendor: 'Prime Meats',
    status: 'safe',
    lastUpdated: new Date(Date.now() - 3 * 60 * 60000)
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'NOT001',
    type: 'new_order',
    title: 'New Order',
    message: 'Order #ORD001 placed for Table 2',
    timestamp: new Date(Date.now() - 5 * 60000),
    read: false,
    orderId: 'ORD001',
    tableNumber: 2
  },
  {
    id: 'NOT002',
    type: 'order_ready',
    title: 'Order Ready',
    message: 'Order #ORD003 is ready for Table 3',
    timestamp: new Date(Date.now() - 2 * 60000),
    read: false,
    orderId: 'ORD003',
    tableNumber: 3
  },
  {
    id: 'NOT003',
    type: 'table_request',
    title: 'Table Request',
    message: 'Table 5 needs assistance',
    timestamp: new Date(Date.now() - 10 * 60000),
    read: true,
    tableNumber: 5
  }
];