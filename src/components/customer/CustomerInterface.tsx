import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Progress } from '../ui/progress';
import { 
  Home, 
  Menu as MenuIcon, 
  ShoppingCart, 
  Calendar, 
  MapPin, 
  User, 
  Search,
  Plus,
  Minus,
  Star,
  Heart,
  Share,
  Phone,
  Clock,
  Truck,
  Gift,
  Percent,
  X,
  CheckCircle,
  LogOut
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

// Types
interface Product {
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

interface CartItem extends Product {
  quantity: number;
  notes?: string;
}

interface Order {
  id: string;
  items: CartItem[];
  status: 'placed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  tableNumber?: number;
  total: number;
  createdAt: Date;
  estimatedTime?: number;
  type: 'dine-in' | 'takeout' | 'delivery';
}

interface Reservation {
  id: string;
  date: Date;
  time: string;
  partySize: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  specialRequests?: string;
}

interface LoyaltyProgram {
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

interface PromoCode {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  description: string;
  isValid: boolean;
}

// Mock Data
const mockProducts: Product[] = [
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

const mockOrders: Order[] = [
  {
    id: 'ORD001',
    items: [
      { ...mockProducts[0], quantity: 1 },
      { ...mockProducts[2], quantity: 1 }
    ],
    status: 'preparing',
    total: 29.98,
    createdAt: new Date(Date.now() - 15 * 60 * 1000),
    estimatedTime: 25,
    type: 'dine-in'
  },
  {
    id: 'ORD002',
    items: [
      { ...mockProducts[1], quantity: 2 }
    ],
    status: 'completed',
    total: 39.98,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    estimatedTime: 0,
    type: 'takeout'
  }
];

const mockLoyalty: LoyaltyProgram = {
  points: 1250,
  tier: 'Gold',
  nextTierPoints: 750,
  rewards: [
    { id: 'r1', name: 'Free Appetizer', pointsCost: 500, description: 'Get any appetizer for free' },
    { id: 'r2', name: '10% Off Next Order', pointsCost: 750, description: 'Save 10% on your next order' },
    { id: 'r3', name: 'Free Dessert', pointsCost: 300, description: 'Complimentary dessert of your choice' }
  ]
};

const mockPromos: PromoCode[] = [
  { code: 'SAVE20', discount: 20, type: 'percentage', description: '20% off your order', isValid: true },
  { code: 'WELCOME10', discount: 10, type: 'fixed', description: '$10 off for new customers', isValid: true }
];

const roleColors = {
  customer: '#06B6D4'
};

// Components
const CustomerHome = ({ onNavigate }: { onNavigate: (tab: string) => void }) => {
  const [featuredItems] = useState(mockProducts.slice(0, 3));
  const [recentOrders] = useState(mockOrders.slice(0, 2));

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Welcome back!</h1>
              <p className="text-gray-600">What would you like to order today?</p>
            </div>
            <Avatar>
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input 
              placeholder="Search for dishes..." 
              className="pl-10"
              onClick={() => onNavigate('menu')}
            />
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Quick Actions */}
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="h-20 flex flex-col gap-2"
                onClick={() => onNavigate('menu')}
              >
                <MenuIcon className="h-6 w-6" style={{ color: roleColors.customer }} />
                <span>Browse Menu</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-20 flex flex-col gap-2"
                onClick={() => onNavigate('orders')}
              >
                <Clock className="h-6 w-6" style={{ color: roleColors.customer }} />
                <span>Track Order</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Featured Items */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Featured Today</h2>
          <div className="space-y-4">
            {featuredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <div className="flex">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-24 h-24 object-cover"
                  />
                  <div className="flex-1 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">{item.name}</h3>
                      <span className="font-bold" style={{ color: roleColors.customer }}>
                        ${item.price}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{item.rating}</span>
                      </div>
                      <Button size="sm" style={{ backgroundColor: roleColors.customer }} className="text-white">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        {recentOrders.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Order #{order.id}</span>
                      <Badge className={
                        order.status === 'preparing' ? 'bg-orange-500 text-white' :
                        order.status === 'ready' ? 'bg-green-500 text-white' :
                        order.status === 'completed' ? 'bg-gray-500 text-white' : 'bg-blue-500 text-white'
                      }>
                        {order.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {order.items.length} items • ${order.total.toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {order.createdAt.toLocaleDateString()} at {order.createdAt.toLocaleTimeString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Loyalty Points */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">Loyalty Points</h3>
              <Badge style={{ backgroundColor: roleColors.customer, color: 'white' }}>
                {mockLoyalty.tier}
              </Badge>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold" style={{ color: roleColors.customer }}>
                {mockLoyalty.points}
              </span>
              <span className="text-sm text-gray-600">
                {mockLoyalty.nextTierPoints} to next tier
              </span>
            </div>
            <Progress 
              value={(mockLoyalty.points / (mockLoyalty.points + mockLoyalty.nextTierPoints)) * 100} 
              className="h-2"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const CustomerMenu = ({ cart, setCart }: { cart: CartItem[]; setCart: (cart: CartItem[]) => void }) => {
  const [products] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];
  
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && product.available;
  });

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-xl font-semibold mb-4">Menu</h1>
          
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input 
              placeholder="Search dishes..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="whitespace-nowrap"
                style={selectedCategory === category ? { backgroundColor: roleColors.customer } : {}}
              >
                {category === 'all' ? 'All' : category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 py-6">
        <div className="space-y-4">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="flex">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-28 h-28 object-cover"
                />
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-medium mb-1">{product.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{product.description}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{product.rating}</span>
                        </div>
                        {product.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <span className="text-lg font-bold" style={{ color: roleColors.customer }}>
                        ${product.price}
                      </span>
                      <Button 
                        size="sm" 
                        className="ml-2"
                        style={{ backgroundColor: roleColors.customer }}
                        onClick={() => addToCart(product)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

const CustomerCart = ({ cart, setCart }: { cart: CartItem[]; setCart: (cart: CartItem[]) => void }) => {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const applyPromoCode = () => {
    const promo = mockPromos.find(p => p.code === promoCode.toUpperCase());
    if (promo && promo.isValid) {
      setAppliedPromo(promo);
      toast.success(`Promo code applied: ${promo.description}`);
    } else {
      toast.error('Invalid promo code');
    }
    setPromoCode('');
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = appliedPromo 
    ? appliedPromo.type === 'percentage' 
      ? subtotal * (appliedPromo.discount / 100)
      : appliedPromo.discount
    : 0;
  const tax = (subtotal - discount) * 0.085;
  const total = subtotal - discount + tax;

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    
    toast.success('Order placed successfully!');
    setCart([]);
    setAppliedPromo(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <h1 className="text-xl font-semibold mb-6">Your Cart</h1>
        
        {cart.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
            <p className="text-gray-600 mb-6">Add some delicious items to get started!</p>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-gray-600">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Promo Code */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <h3 className="font-medium mb-3">Promo Code</h3>
                {appliedPromo ? (
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <span className="font-medium text-green-800">{appliedPromo.code}</span>
                      <p className="text-sm text-green-600">{appliedPromo.description}</p>
                    </div>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => setAppliedPromo(null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <Button onClick={applyPromoCode}>Apply</Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <h3 className="font-medium mb-4">Order Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Checkout Button */}
            <Button 
              className="w-full h-12"
              style={{ backgroundColor: roleColors.customer }}
              onClick={handleCheckout}
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              Place Order - ${total.toFixed(2)}
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

const CustomerOrders = () => {
  const [orders] = useState(mockOrders);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'placed': return 'bg-blue-500 text-white';
      case 'preparing': return 'bg-orange-500 text-white';
      case 'ready': return 'bg-green-500 text-white';
      case 'completed': return 'bg-gray-500 text-white';
      case 'cancelled': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <h1 className="text-xl font-semibold mb-6">Your Orders</h1>
        
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <Clock className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
            <p className="text-gray-600">Your order history will appear here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium">Order #{order.id}</h3>
                    <Badge className={getStatusColor(order.status)}>
                      {order.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 mb-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span>{item.quantity}x {item.name}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                      <p>{order.createdAt.toLocaleDateString()} • {order.type}</p>
                      {order.estimatedTime && order.estimatedTime > 0 && (
                        <p className="flex items-center gap-1 mt-1">
                          <Clock className="h-4 w-4" />
                          {order.estimatedTime} min remaining
                        </p>
                      )}
                    </div>
                    <span className="font-semibold">${order.total.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const CustomerProfile = ({ onLogout }: { onLogout: () => void }) => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <div className="text-center mb-6">
          <Avatar className="w-20 h-20 mx-auto mb-4">
            <AvatarFallback className="text-2xl">JD</AvatarFallback>
          </Avatar>
          <h1 className="text-xl font-semibold">John Doe</h1>
          <p className="text-gray-600">john.doe@example.com</p>
        </div>

        {/* Loyalty Status */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">Loyalty Status</h3>
              <Badge style={{ backgroundColor: roleColors.customer, color: 'white' }}>
                {mockLoyalty.tier}
              </Badge>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold" style={{ color: roleColors.customer }}>
                {mockLoyalty.points}
              </span>
              <span className="text-sm text-gray-600">
                {mockLoyalty.nextTierPoints} to next tier
              </span>
            </div>
            <Progress 
              value={(mockLoyalty.points / (mockLoyalty.points + mockLoyalty.nextTierPoints)) * 100} 
              className="h-2"
            />
          </CardContent>
        </Card>

        {/* Available Rewards */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Available Rewards</h2>
          <div className="space-y-3">
            {mockLoyalty.rewards.map((reward) => (
              <Card key={reward.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{reward.name}</h3>
                      <p className="text-sm text-gray-600">{reward.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium" style={{ color: roleColors.customer }}>
                        {reward.pointsCost} pts
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        disabled={mockLoyalty.points < reward.pointsCost}
                      >
                        {mockLoyalty.points >= reward.pointsCost ? 'Redeem' : 'Not enough points'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Profile Actions */}
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            <User className="h-5 w-5 mr-3" />
            Edit Profile
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <MapPin className="h-5 w-5 mr-3" />
            Delivery Addresses
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Phone className="h-5 w-5 mr-3" />
            Contact Support
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50"
            onClick={onLogout}
          >
            <LogOut className="h-5 w-5 mr-3" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};

// Mobile Bottom Navigation
const BottomNavigation = ({ activeTab, onTabChange }: { 
  activeTab: string; 
  onTabChange: (tab: string) => void; 
}) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'menu', label: 'Menu', icon: MenuIcon },
    { id: 'cart', label: 'Cart', icon: ShoppingCart },
    { id: 'orders', label: 'Orders', icon: Calendar },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-colors ${
                isActive ? 'text-white' : 'text-gray-600'
              }`}
              style={{
                backgroundColor: isActive ? roleColors.customer : 'transparent'
              }}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Main Customer Interface
export const CustomerInterface = ({ onLogout }: { onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <CustomerHome onNavigate={setActiveTab} />;
      case 'menu':
        return <CustomerMenu cart={cart} setCart={setCart} />;
      case 'cart':
        return <CustomerCart cart={cart} setCart={setCart} />;
      case 'orders':
        return <CustomerOrders />;
      case 'profile':
        return <CustomerProfile onLogout={onLogout} />;
      default:
        return <CustomerHome onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderContent()}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};