import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { 
  LayoutDashboard,
  TableProperties,
  ClipboardList,
  Users,
  Bell,
  User,
  Plus,
  Minus,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  Clock,
  DollarSign,
  Star,
  Coffee,
  Utensils,
  RefreshCw,
  MessageSquare,
  LogOut,
  Menu as MenuIcon
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { motion, AnimatePresence } from 'motion/react';

// Types
interface Table {
  id: string;
  number: number;
  zone: string;
  capacity: number;
  status: 'free' | 'seated' | 'served';
  orderId?: string;
  guestCount?: number;
  seatedAt?: Date;
}

interface Order {
  id: string;
  tableNumber: number;
  items: OrderItem[];
  status: 'placed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  total: number;
  createdAt: Date;
  estimatedTime?: number;
  type: 'dine-in' | 'takeout' | 'delivery';
  specialRequests?: string;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
  status: 'pending' | 'preparing' | 'ready';
}

interface Notification {
  id: string;
  type: 'new_order' | 'order_ready' | 'table_request';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  orderId?: string;
  tableNumber?: number;
}

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  available: boolean;
}

// Mock Data
const mockTables: Table[] = [
  { id: 't1', number: 1, zone: 'Main', capacity: 4, status: 'free' },
  { id: 't2', number: 2, zone: 'Main', capacity: 2, status: 'seated', guestCount: 2, seatedAt: new Date(Date.now() - 15 * 60 * 1000) },
  { id: 't3', number: 3, zone: 'Main', capacity: 6, status: 'served', orderId: 'ORD001', guestCount: 4, seatedAt: new Date(Date.now() - 45 * 60 * 1000) },
  { id: 't4', number: 4, zone: 'Patio', capacity: 4, status: 'free' },
  { id: 't5', number: 5, zone: 'Patio', capacity: 2, status: 'seated', guestCount: 2, seatedAt: new Date(Date.now() - 30 * 60 * 1000) },
  { id: 't6', number: 6, zone: 'Private', capacity: 8, status: 'free' },
  { id: 't7', number: 7, zone: 'Main', capacity: 4, status: 'served', orderId: 'ORD002', guestCount: 3, seatedAt: new Date(Date.now() - 60 * 60 * 1000) },
  { id: 't8', number: 8, zone: 'Main', capacity: 2, status: 'free' }
];

const mockOrders: Order[] = [
  {
    id: 'ORD001',
    tableNumber: 3,
    items: [
      { id: '1', name: 'Margherita Pizza', price: 16.99, quantity: 2, status: 'preparing' },
      { id: '2', name: 'Caesar Salad', price: 12.99, quantity: 1, status: 'ready' }
    ],
    status: 'preparing',
    total: 46.97,
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
    estimatedTime: 15,
    type: 'dine-in'
  },
  {
    id: 'ORD002',
    tableNumber: 7,
    items: [
      { id: '3', name: 'Classic Burger', price: 14.99, quantity: 2, status: 'preparing' },
      { id: '4', name: 'French Fries', price: 6.99, quantity: 1, status: 'preparing' }
    ],
    status: 'preparing',
    total: 36.97,
    createdAt: new Date(Date.now() - 45 * 60 * 1000),
    estimatedTime: 20,
    type: 'dine-in'
  },
  {
    id: 'ORD003',
    tableNumber: 12,
    items: [
      { id: '5', name: 'Spaghetti Carbonara', price: 18.99, quantity: 1, status: 'ready' }
    ],
    status: 'ready',
    total: 18.99,
    createdAt: new Date(Date.now() - 10 * 60 * 1000),
    type: 'takeout'
  }
];

const mockProducts: Product[] = [
  { id: '1', name: 'Margherita Pizza', price: 16.99, category: 'Pizza', available: true },
  { id: '2', name: 'Pepperoni Pizza', price: 19.99, category: 'Pizza', available: true },
  { id: '3', name: 'Caesar Salad', price: 12.99, category: 'Salads', available: true },
  { id: '4', name: 'Classic Burger', price: 14.99, category: 'Burgers', available: true },
  { id: '5', name: 'Spaghetti Carbonara', price: 18.99, category: 'Pasta', available: true },
  { id: '6', name: 'Chocolate Cake', price: 8.99, category: 'Desserts', available: true }
];

const mockNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'order_ready',
    title: 'Order Ready',
    message: 'Order #ORD003 is ready for pickup',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    read: false,
    orderId: 'ORD003'
  },
  {
    id: 'n2',
    type: 'table_request',
    title: 'Table Assistance',
    message: 'Table 5 requests assistance',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    read: false,
    tableNumber: 5
  }
];

const roleColors = {
  waiter: '#10B981'
};

// Components
const WaiterDashboard = ({ 
  tables, 
  orders, 
  notifications 
}: { 
  tables: Table[]; 
  orders: Order[]; 
  notifications: Notification[];
}) => {
  const totalTables = tables.length;
  const occupiedTables = tables.filter(t => t.status !== 'free').length;
  const activeOrders = orders.filter(o => o.status === 'preparing' || o.status === 'placed').length;
  const readyOrders = orders.filter(o => o.status === 'ready').length;
  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your shift overview</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Tables</p>
                  <p className="text-2xl font-semibold">{occupiedTables}/{totalTables}</p>
                </div>
                <TableProperties className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Orders</p>
                  <p className="text-2xl font-semibold">{activeOrders}</p>
                </div>
                <ClipboardList className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Ready Orders</p>
                  <p className="text-2xl font-semibold text-orange-600">{readyOrders}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Notifications</p>
                  <p className="text-2xl font-semibold text-red-600">{unreadNotifications}</p>
                </div>
                <Bell className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-16 flex flex-col gap-2">
                <Plus className="h-6 w-6" style={{ color: roleColors.waiter }} />
                <span>New Order</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col gap-2">
                <Users className="h-6 w-6" style={{ color: roleColors.waiter }} />
                <span>Seat Guests</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Notifications */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {notifications.slice(0, 3).map((notification) => (
                <div key={notification.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    notification.read ? 'bg-gray-300' : 'bg-red-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{notification.title}</p>
                    <p className="text-sm text-gray-600">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {notification.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const WaiterTables = ({ tables, setTables }: { tables: Table[]; setTables: (tables: Table[]) => void }) => {
  const [selectedZone, setSelectedZone] = useState('all');
  const zones = ['all', ...Array.from(new Set(tables.map(t => t.zone)))];

  const filteredTables = selectedZone === 'all' 
    ? tables 
    : tables.filter(t => t.zone === selectedZone);

  const getTableStatusColor = (status: Table['status']) => {
    switch (status) {
      case 'free': return 'bg-gray-100 border-gray-200';
      case 'seated': return 'bg-blue-100 border-blue-200';
      case 'served': return 'bg-green-100 border-green-200';
      default: return 'bg-gray-100 border-gray-200';
    }
  };

  const handleTableAction = (tableId: string, action: 'seat' | 'clear' | 'order') => {
    setTables(tables.map(table => {
      if (table.id === tableId) {
        switch (action) {
          case 'seat':
            return { 
              ...table, 
              status: 'seated', 
              guestCount: 2, 
              seatedAt: new Date() 
            };
          case 'clear':
            return { 
              ...table, 
              status: 'free', 
              guestCount: undefined, 
              seatedAt: undefined, 
              orderId: undefined 
            };
          case 'order':
            return { 
              ...table, 
              status: 'served',
              orderId: `ORD${Date.now()}`
            };
          default:
            return table;
        }
      }
      return table;
    }));
    
    const actionText = action === 'seat' ? 'seated' : action === 'clear' ? 'cleared' : 'order taken';
    toast.success(`Table ${tables.find(t => t.id === tableId)?.number} ${actionText}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold">Tables</h1>
          <RefreshCw className="h-5 w-5 text-gray-600" />
        </div>

        {/* Zone Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {zones.map(zone => (
            <Button
              key={zone}
              variant={selectedZone === zone ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedZone(zone)}
              className="whitespace-nowrap"
              style={selectedZone === zone ? { backgroundColor: roleColors.waiter } : {}}
            >
              {zone === 'all' ? 'All Zones' : zone}
            </Button>
          ))}
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filteredTables.map((table) => (
            <Card 
              key={table.id} 
              className={`${getTableStatusColor(table.status)} transition-colors`}
            >
              <CardContent className="p-4">
                <div className="text-center mb-4">
                  <div className="text-2xl font-bold mb-1">T{table.number}</div>
                  <div className="text-sm text-gray-600">{table.zone} • {table.capacity} seats</div>
                  <Badge 
                    className={`mt-2 ${
                      table.status === 'free' ? 'bg-gray-500 text-white' :
                      table.status === 'seated' ? 'bg-blue-500 text-white' :
                      'bg-green-500 text-white'
                    }`}
                  >
                    {table.status}
                  </Badge>
                </div>

                {table.status !== 'free' && (
                  <div className="text-center mb-4 text-sm text-gray-600">
                    <p>{table.guestCount} guests</p>
                    {table.seatedAt && (
                      <p>{Math.floor((Date.now() - table.seatedAt.getTime()) / 60000)} min</p>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  {table.status === 'free' && (
                    <Button 
                      size="sm" 
                      className="w-full"
                      style={{ backgroundColor: roleColors.waiter }}
                      onClick={() => handleTableAction(table.id, 'seat')}
                    >
                      <Users className="h-4 w-4 mr-2" />
                      Seat Guests
                    </Button>
                  )}
                  
                  {table.status === 'seated' && (
                    <Button 
                      size="sm" 
                      className="w-full"
                      style={{ backgroundColor: roleColors.waiter }}
                      onClick={() => handleTableAction(table.id, 'order')}
                    >
                      <ClipboardList className="h-4 w-4 mr-2" />
                      Take Order
                    </Button>
                  )}
                  
                  {table.status === 'served' && (
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleTableAction(table.id, 'clear')}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Clear Table
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

const WaiterOrders = ({ orders }: { orders: Order[] }) => {
  const [statusFilter, setStatusFilter] = useState('all');
  
  const filteredOrders = statusFilter === 'all' 
    ? orders 
    : orders.filter(o => o.status === statusFilter);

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

  const handleOrderAction = (orderId: string, action: 'complete' | 'cancel') => {
    const actionText = action === 'complete' ? 'completed' : 'cancelled';
    toast.success(`Order ${orderId} ${actionText}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold">Orders</h1>
          <RefreshCw className="h-5 w-5 text-gray-600" />
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['all', 'placed', 'preparing', 'ready', 'completed'].map(status => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className="whitespace-nowrap"
              style={statusFilter === status ? { backgroundColor: roleColors.waiter } : {}}
            >
              {status === 'all' ? 'All Orders' : status.charAt(0).toUpperCase() + status.slice(1)}
            </Button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <Card key={order.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-medium">Order #{order.id}</h3>
                    <p className="text-sm text-gray-600">
                      Table {order.tableNumber} • {order.type}
                    </p>
                  </div>
                  <Badge className={getStatusColor(order.status)}>
                    {order.status}
                  </Badge>
                </div>

                <div className="space-y-2 mb-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <span className="text-sm">
                        {item.quantity}x {item.name}
                        {item.notes && <span className="text-gray-500"> - {item.notes}</span>}
                      </span>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="outline"
                          className={
                            item.status === 'ready' ? 'border-green-500 text-green-700' :
                            item.status === 'preparing' ? 'border-orange-500 text-orange-700' :
                            'border-gray-500 text-gray-700'
                          }
                        >
                          {item.status}
                        </Badge>
                        <span className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    <p>{order.createdAt.toLocaleTimeString()}</p>
                    {order.estimatedTime && order.estimatedTime > 0 && (
                      <p className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {order.estimatedTime} min
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">${order.total.toFixed(2)}</span>
                    {order.status === 'ready' && (
                      <Button 
                        size="sm"
                        style={{ backgroundColor: roleColors.waiter }}
                        onClick={() => handleOrderAction(order.id, 'complete')}
                      >
                        Serve
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

const WaiterNewOrder = ({ products }: { products: Product[] }) => {
  const [selectedTable, setSelectedTable] = useState('');
  const [orderItems, setOrderItems] = useState<{ product: Product; quantity: number; notes: string }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const addToOrder = (product: Product) => {
    const existingItem = orderItems.find(item => item.product.id === product.id);
    if (existingItem) {
      setOrderItems(orderItems.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setOrderItems([...orderItems, { product, quantity: 1, notes: '' }]);
    }
  };

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setOrderItems(orderItems.filter(item => item.product.id !== productId));
    } else {
      setOrderItems(orderItems.map(item => 
        item.product.id === productId 
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const total = orderItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleSubmitOrder = () => {
    if (!selectedTable || orderItems.length === 0) {
      toast.error('Please select a table and add items to the order');
      return;
    }
    
    toast.success(`Order submitted for Table ${selectedTable}`);
    setOrderItems([]);
    setSelectedTable('');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <h1 className="text-xl font-semibold mb-6">New Order</h1>

        {/* Table Selection */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <label className="block text-sm font-medium mb-2">Select Table</label>
            <select
              value={selectedTable}
              onChange={(e) => setSelectedTable(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg"
            >
              <option value="">Choose a table...</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                <option key={num} value={num}>Table {num}</option>
              ))}
            </select>
          </CardContent>
        </Card>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap"
              style={selectedCategory === category ? { backgroundColor: roleColors.waiter } : {}}
            >
              {category === 'all' ? 'All' : category}
            </Button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="space-y-4 mb-6">
          {filteredProducts.map((product) => (
            <Card key={product.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.category}</p>
                    <p className="font-semibold mt-1" style={{ color: roleColors.waiter }}>
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {orderItems.find(item => item.product.id === product.id) ? (
                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(product.id, 
                            (orderItems.find(item => item.product.id === product.id)?.quantity || 0) - 1
                          )}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center">
                          {orderItems.find(item => item.product.id === product.id)?.quantity || 0}
                        </span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(product.id, 
                            (orderItems.find(item => item.product.id === product.id)?.quantity || 0) + 1
                          )}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <Button 
                        size="sm"
                        style={{ backgroundColor: roleColors.waiter }}
                        onClick={() => addToOrder(product)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        {orderItems.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mb-4">
                {orderItems.map((item) => (
                  <div key={item.product.id} className="flex justify-between">
                    <span>{item.quantity}x {item.product.name}</span>
                    <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Submit Button */}
        <Button 
          className="w-full h-12"
          style={{ backgroundColor: roleColors.waiter }}
          onClick={handleSubmitOrder}
          disabled={!selectedTable || orderItems.length === 0}
        >
          Submit Order
        </Button>
      </div>
    </div>
  );
};

const WaiterProfile = ({ onLogout }: { onLogout: () => void }) => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <div className="text-center mb-6">
          <Avatar className="w-20 h-20 mx-auto mb-4">
            <AvatarFallback className="text-2xl">SW</AvatarFallback>
          </Avatar>
          <h1 className="text-xl font-semibold">Sarah Wilson</h1>
          <p className="text-gray-600">Waiter • Evening Shift</p>
        </div>

        {/* Shift Info */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-medium mb-3">Current Shift</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Start Time</span>
                <span>5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">End Time</span>
                <span>1:00 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Hours Worked</span>
                <span>3.5 hrs</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Stats */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-medium mb-3">Today's Performance</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: roleColors.waiter }}>12</p>
                <p className="text-sm text-gray-600">Tables Served</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: roleColors.waiter }}>$485</p>
                <p className="text-sm text-gray-600">Total Sales</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: roleColors.waiter }}>4.8</p>
                <p className="text-sm text-gray-600">Avg Rating</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: roleColors.waiter }}>$58</p>
                <p className="text-sm text-gray-600">Tips Earned</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            <User className="h-5 w-5 mr-3" />
            Edit Profile
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Clock className="h-5 w-5 mr-3" />
            View Schedule
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <MessageSquare className="h-5 w-5 mr-3" />
            Team Chat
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
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tables', label: 'Tables', icon: TableProperties },
    { id: 'orders', label: 'Orders', icon: ClipboardList },
    { id: 'new-order', label: 'New Order', icon: Plus },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 z-50">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center gap-1 py-2 px-2 rounded-lg transition-colors ${
                isActive ? 'text-white' : 'text-gray-600'
              }`}
              style={{
                backgroundColor: isActive ? roleColors.waiter : 'transparent'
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

// Main Waiter Interface
export const WaiterInterface = ({ onLogout }: { onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tables, setTables] = useState<Table[]>(mockTables);
  const [orders] = useState<Order[]>(mockOrders);
  const [notifications] = useState<Notification[]>(mockNotifications);
  const [products] = useState<Product[]>(mockProducts);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <WaiterDashboard tables={tables} orders={orders} notifications={notifications} />;
      case 'tables':
        return <WaiterTables tables={tables} setTables={setTables} />;
      case 'orders':
        return <WaiterOrders orders={orders} />;
      case 'new-order':
        return <WaiterNewOrder products={products} />;
      case 'profile':
        return <WaiterProfile onLogout={onLogout} />;
      default:
        return <WaiterDashboard tables={tables} orders={orders} notifications={notifications} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderContent()}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};