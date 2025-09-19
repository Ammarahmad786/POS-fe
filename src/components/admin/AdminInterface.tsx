import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { 
  LayoutDashboard,
  Users,
  Settings,
  BarChart3,
  Package,
  Building2,
  DollarSign,
  ShoppingCart,
  Clock,
  TrendingUp,
  TrendingDown,
  Target,
  Star,
  Zap,
  Bell,
  Search,
  Plus,
  Upload,
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
  Download,
  RefreshCw,
  Filter,
  Mail,
  FileText,
  AlertCircle,
  Shield,
  Menu as MenuIcon,
  X,
  Save,
  CheckCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from 'recharts';

// Types
type UserRole = 'customer' | 'waiter' | 'chef' | 'admin' | 'restaurant';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'inactive';
  lastLogin: Date;
  avatar?: string;
  notes?: string;
}

interface ActivityFeedItem {
  id: string;
  type: 'user_created' | 'menu_updated' | 'price_changed' | 'order_placed';
  title: string;
  description: string;
  timestamp: Date;
  userId?: string;
  userName?: string;
}

interface AdminKPI {
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  icon: any;
}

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

interface InventoryItem {
  id: string;
  name: string;
  category: 'meat' | 'vegetables' | 'sauces' | 'dairy' | 'grains' | 'spices';
  currentQuantity: number;
  threshold: number;
  unit: string;
  vendor: string;
  status: 'safe' | 'low' | 'critical';
  lastUpdated: Date;
}

// Mock Data
const mockAdminUsers: AdminUser[] = [
  {
    id: 'admin_001',
    name: 'John Smith',
    email: 'john.smith@restaurant.com',
    role: 'admin',
    status: 'active',
    lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000),
    notes: 'System administrator'
  },
  {
    id: 'admin_002',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@restaurant.com',
    role: 'restaurant',
    status: 'active',
    lastLogin: new Date(Date.now() - 24 * 60 * 60 * 1000),
    notes: 'Restaurant manager - Main location'
  },
  {
    id: 'admin_003',
    name: 'Mike Chen',
    email: 'mike.chen@restaurant.com',
    role: 'chef',
    status: 'active',
    lastLogin: new Date(Date.now() - 30 * 60 * 1000),
    notes: 'Head chef - Evening shift'
  },
  {
    id: 'admin_004',
    name: 'Emma Davis',
    email: 'emma.davis@restaurant.com',
    role: 'waiter',
    status: 'active',
    lastLogin: new Date(Date.now() - 45 * 60 * 1000),
    notes: 'Senior waitstaff'
  },
  {
    id: 'admin_005',
    name: 'David Wilson',
    email: 'david.wilson@restaurant.com',
    role: 'waiter',
    status: 'inactive',
    lastLogin: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    notes: 'On leave'
  },
  {
    id: 'admin_006',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@restaurant.com',
    role: 'customer',
    status: 'active',
    lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000),
    notes: 'VIP customer - Gold tier'
  }
];

const mockActivityFeed: ActivityFeedItem[] = [
  {
    id: 'act_001',
    type: 'user_created',
    title: 'New User Added',
    description: 'Emma Davis added as Waiter',
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    userId: 'admin_004',
    userName: 'Admin User'
  },
  {
    id: 'act_002',
    type: 'menu_updated',
    title: 'Menu Item Updated',
    description: 'Margherita Pizza price updated to $16.99',
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    userId: 'admin_002',
    userName: 'Sarah Johnson'
  },
  {
    id: 'act_003',
    type: 'order_placed',
    title: 'Large Order Placed',
    description: 'Order #ORD123 - $245.50 for Table 8',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
  },
  {
    id: 'act_004',
    type: 'price_changed',
    title: 'Price Update',
    description: 'Caesar Salad price changed from $11.99 to $12.99',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    userId: 'admin_001',
    userName: 'John Smith'
  }
];

const mockAdminKPIs: AdminKPI[] = [
  {
    label: 'Total Revenue',
    value: '$47,256',
    change: 12.5,
    trend: 'up',
    icon: DollarSign
  },
  {
    label: 'Total Orders',
    value: '1,247',
    change: 8.2,
    trend: 'up',
    icon: ShoppingCart
  },
  {
    label: 'Avg Prep Time',
    value: '18 min',
    change: -5.3,
    trend: 'down',
    icon: Clock
  },
  {
    label: 'Active Users',
    value: '234',
    change: 15.8,
    trend: 'up',
    icon: Users
  }
];

const mockSalesData = [
  { date: 'Mon', sales: 12450, orders: 89 },
  { date: 'Tue', sales: 15320, orders: 112 },
  { date: 'Wed', sales: 11890, orders: 95 },
  { date: 'Thu', sales: 18750, orders: 134 },
  { date: 'Fri', sales: 22340, orders: 167 },
  { date: 'Sat', sales: 25680, orders: 189 },
  { date: 'Sun', sales: 19420, orders: 145 }
];

const mockOrderTypesData = [
  { name: 'Dine-in', value: 45, color: '#7C3AED' },
  { name: 'Takeout', value: 30, color: '#06B6D4' },
  { name: 'Delivery', value: 25, color: '#10B981' }
];

const mockTopSellers = [
  { name: 'Margherita Pizza', sales: 234, revenue: 3925.66 },
  { name: 'Caesar Salad', sales: 189, revenue: 2453.11 },
  { name: 'Pasta Carbonara', sales: 156, revenue: 2962.44 },
  { name: 'Classic Burger', sales: 143, revenue: 2143.57 },
  { name: 'Grilled Salmon', sales: 98, revenue: 2449.02 }
];

const mockInventoryItems: InventoryItem[] = [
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

const roleColors = {
  admin: '#7C3AED'
};

// Admin Components will be added to this file
// This is a placeholder structure - the actual components would be imported here

export const AdminDashboard = () => {
  // Implementation moved from App.tsx
  const [dateRange, setDateRange] = useState('7d');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">System overview and key metrics</p>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {mockAdminKPIs.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">{kpi.label}</p>
                        <p className="text-2xl font-semibold text-gray-900 mt-1">{kpi.value}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Icon className="h-6 w-6" style={{ color: roleColors.admin }} />
                        </div>
                        <div className={`flex items-center gap-1 text-sm mt-2 ${
                          kpi.trend === 'up' ? 'text-green-600' : 
                          kpi.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {kpi.trend === 'up' ? (
                            <TrendingUp className="h-4 w-4" />
                          ) : kpi.trend === 'down' ? (
                            <TrendingDown className="h-4 w-4" />
                          ) : null}
                          <span>{Math.abs(kpi.change)}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Sales Trend Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Sales Trend
                </CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">7D</Button>
                  <Button size="sm" variant="outline">30D</Button>
                  <Button size="sm" variant="outline">90D</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockSalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value, name) => [
                        name === 'sales' ? `$${value}` : value,
                        name === 'sales' ? 'Sales' : 'Orders'
                      ]}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="sales" 
                      stroke={roleColors.admin} 
                      strokeWidth={3}
                      dot={{ fill: roleColors.admin, strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Order Types */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Order Types
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mockOrderTypesData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {mockOrderTypesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Sellers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Top Sellers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockTopSellers} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={100} />
                    <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                    <Bar dataKey="revenue" fill={roleColors.admin} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Activity Feed & Shortcuts */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
                    <Users className="h-5 w-5" />
                    <span className="text-sm">Add User</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
                    <MenuIcon className="h-5 w-5" />
                    <span className="text-sm">Add Menu Item</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
                    <Package className="h-5 w-5" />
                    <span className="text-sm">Purchase Order</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
                    <BarChart3 className="h-5 w-5" />
                    <span className="text-sm">View Reports</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Activity Feed */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-60 overflow-y-auto">
                  {mockActivityFeed.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-purple-500 mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.title}</p>
                        <p className="text-xs text-gray-600">{activity.description}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {activity.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// Admin Users Component
export const AdminUsers = () => {
  const [users, setUsers] = useState<AdminUser[]>(mockAdminUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showUserDrawer, setShowUserDrawer] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleUserClick = (user: AdminUser) => {
    setSelectedUser(user);
    setIsEditing(true);
    setShowUserDrawer(true);
  };

  const handleAddUser = () => {
    setSelectedUser(null);
    setIsEditing(false);
    setShowUserDrawer(true);
  };

  const handleRoleChange = (userId: string, newRole: UserRole) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, role: newRole } : user
    ));
    toast.success('Role updated successfully');
  };

  const handleBulkAction = (action: 'activate' | 'deactivate') => {
    setUsers(prev => prev.map(user => 
      selectedUsers.includes(user.id) 
        ? { ...user, status: action === 'activate' ? 'active' : 'inactive' }
        : user
    ));
    toast.success(`${selectedUsers.length} users ${action}d`);
    setSelectedUsers([]);
  };

  const handleImportCSV = () => {
    const sampleUsers: AdminUser[] = [
      {
        id: `admin_${Date.now()}_1`,
        name: 'Alex Johnson',
        email: 'alex.johnson@restaurant.com',
        role: 'waiter',
        status: 'active',
        lastLogin: new Date(),
        notes: 'Imported from CSV'
      },
      {
        id: `admin_${Date.now()}_2`,
        name: 'Maria Rodriguez',
        email: 'maria.rodriguez@restaurant.com',
        role: 'chef',
        status: 'active',
        lastLogin: new Date(),
        notes: 'Imported from CSV'
      }
    ];
    setUsers(prev => [...prev, ...sampleUsers]);
    toast.success('2 users imported from CSV');
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'admin': return 'bg-purple-500 text-white';
      case 'restaurant': return 'bg-blue-500 text-white';
      case 'chef': return 'bg-orange-500 text-white';
      case 'waiter': return 'bg-green-500 text-white';
      case 'customer': return 'bg-gray-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const formatLastLogin = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    if (diff < 1) return 'Just now';
    if (diff < 24) return `${diff}h ago`;
    const days = Math.floor(diff / 24);
    return `${days}d ago`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Users</h1>
              <p className="text-gray-600">Manage system users and their roles</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={handleImportCSV}>
                <Upload className="h-4 w-4 mr-2" />
                Import CSV
              </Button>
              <Button onClick={handleAddUser} style={{ backgroundColor: roleColors.admin }} className="text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">All Roles</option>
                  <option value="admin">Admin</option>
                  <option value="restaurant">Restaurant Manager</option>
                  <option value="chef">Chef</option>
                  <option value="waiter">Waiter</option>
                  <option value="customer">Customer</option>
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            {selectedUsers.length > 0 && (
              <div className="mt-4 flex items-center gap-4 p-3 bg-purple-50 rounded-lg">
                <span className="text-sm text-purple-800">
                  {selectedUsers.length} users selected
                </span>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleBulkAction('activate')}>
                    Activate
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleBulkAction('deactivate')}>
                    Deactivate
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* User Table - Desktop */}
        <Card className="hidden lg:block">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left">
                      <input
                        type="checkbox"
                        checked={selectedUsers.length === filteredUsers.length}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedUsers(filteredUsers.map(user => user.id));
                          } else {
                            setSelectedUsers([]);
                          }
                        }}
                      />
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Role</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Last Login</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedUsers.includes(user.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedUsers(prev => [...prev, user.id]);
                            } else {
                              setSelectedUsers(prev => prev.filter(id => id !== user.id));
                            }
                          }}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium">{user.name.charAt(0)}</span>
                          </div>
                          <span className="font-medium">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{user.email}</td>
                      <td className="px-6 py-4">
                        <select
                          value={user.role}
                          onChange={(e) => handleRoleChange(user.id, e.target.value as UserRole)}
                          className="px-2 py-1 border border-gray-300 rounded text-sm"
                        >
                          <option value="admin">Admin</option>
                          <option value="restaurant">Restaurant Manager</option>
                          <option value="chef">Chef</option>
                          <option value="waiter">Waiter</option>
                          <option value="customer">Customer</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={user.status === 'active' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}>
                          {user.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{formatLastLogin(user.lastLogin)}</td>
                      <td className="px-6 py-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem onClick={() => handleUserClick(user)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleUserClick(user)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* User Cards - Mobile/Tablet */}
        <div className="lg:hidden space-y-4">
          {filteredUsers.map((user) => (
            <Card key={user.id} className="cursor-pointer" onClick={() => handleUserClick(user)}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="font-medium">{user.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-medium">{user.name}</h3>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={getRoleColor(user.role)}>
                      {user.role}
                    </Badge>
                    <p className="text-sm text-gray-600 mt-1">{formatLastLogin(user.lastLogin)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* User Drawer */}
        {showUserDrawer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
            <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b">
                  <h2 className="text-lg font-semibold">
                    {isEditing ? 'Edit User' : 'Add User'}
                  </h2>
                  <Button variant="ghost" size="sm" onClick={() => setShowUserDrawer(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                  <UserForm
                    user={selectedUser}
                    onSave={(userData) => {
                      if (selectedUser) {
                        setUsers(prev => prev.map(user => 
                          user.id === selectedUser.id ? { ...user, ...userData } : user
                        ));
                        toast.success('User updated successfully');
                      } else {
                        const newUser: AdminUser = {
                          id: `admin_${Date.now()}`,
                          name: userData.name || '',
                          email: userData.email || '',
                          role: userData.role || 'customer',
                          status: 'active',
                          lastLogin: new Date(),
                          notes: userData.notes
                        };
                        setUsers(prev => [...prev, newUser]);
                        toast.success('User added successfully');
                      }
                      setShowUserDrawer(false);
                    }}
                    onCancel={() => setShowUserDrawer(false)}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const UserForm = ({ 
  user, 
  onSave, 
  onCancel 
}: { 
  user: AdminUser | null;
  onSave: (data: Partial<AdminUser>) => void;
  onCancel: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'customer' as UserRole,
    notes: user?.notes || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">Name</label>
        <Input
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Email</label>
        <Input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Role</label>
        <select
          value={formData.role}
          onChange={(e) => setFormData({...formData, role: e.target.value as UserRole})}
          className="w-full p-2 border border-gray-300 rounded-lg"
        >
          <option value="customer">Customer</option>
          <option value="waiter">Waiter</option>
          <option value="chef">Chef</option>
          <option value="restaurant">Restaurant Manager</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Notes</label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({...formData, notes: e.target.value})}
          className="w-full p-3 border border-gray-300 rounded-lg"
          rows={3}
          placeholder="Additional notes..."
        />
      </div>

      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" style={{ backgroundColor: roleColors.admin }} className="text-white flex-1">
          {user ? 'Update' : 'Add'} User
        </Button>
      </div>
    </form>
  );
};

// Admin Menu Management
export const AdminMenu = () => {
  const [menuItems, setMenuItems] = useState<Product[]>(mockProducts);
  const [categories, setCategories] = useState(['Pizza', 'Salads', 'Burgers', 'Pasta', 'Desserts']);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showItemModal, setShowItemModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Product | null>(null);

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddItem = () => {
    setSelectedItem(null);
    setShowItemModal(true);
  };

  const handleEditItem = (item: Product) => {
    setSelectedItem(item);
    setShowItemModal(true);
  };

  const handleToggleAvailability = (itemId: string) => {
    setMenuItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, available: !item.available } : item
    ));
    toast.success('Item availability updated');
  };

  const handleSaveItem = (itemData: Partial<Product>) => {
    if (selectedItem) {
      // Edit existing item
      setMenuItems(prev => prev.map(item => 
        item.id === selectedItem.id ? { ...item, ...itemData } : item
      ));
      toast.success('Menu item updated successfully');
    } else {
      // Add new item
      const newItem: Product = {
        id: `item_${Date.now()}`,
        name: itemData.name || '',
        price: itemData.price || 0,
        image: itemData.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
        category: itemData.category || 'Other',
        tags: itemData.tags || [],
        rating: 0,
        description: itemData.description || '',
        available: true
      };
      setMenuItems(prev => [...prev, newItem]);
      toast.success('Menu item added successfully');
    }
    setShowItemModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Menu Management</h1>
              <p className="text-gray-600">Manage menu items and categories</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Menu
              </Button>
              <Button onClick={handleAddItem} style={{ backgroundColor: roleColors.admin }} className="text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search menu items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="aspect-video relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Badge className={item.available ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}>
                    {item.available ? 'Available' : 'Unavailable'}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">{item.name}</h3>
                  <span className="text-lg font-bold text-purple-600">${item.price}</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{item.category}</Badge>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleToggleAvailability(item.id)}
                    >
                      {item.available ? 'Disable' : 'Enable'}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleEditItem(item)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Menu Item Modal */}
        {showItemModal && (
          <MenuItemForm
            item={selectedItem}
            categories={categories}
            onSave={handleSaveItem}
            onCancel={() => setShowItemModal(false)}
          />
        )}
      </div>
    </div>
  );
};

// Menu Item Form Component
const MenuItemForm = ({ 
  item, 
  categories, 
  onSave, 
  onCancel 
}: { 
  item: Product | null;
  categories: string[];
  onSave: (data: Partial<Product>) => void;
  onCancel: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: item?.name || '',
    price: item?.price || 0,
    image: item?.image || '',
    category: item?.category || categories[0] || 'Other',
    description: item?.description || '',
    tags: item?.tags?.join(', ') || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || formData.price <= 0) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    onSave({
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">
            {item ? 'Edit Menu Item' : 'Add Menu Item'}
          </h2>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Item Name *</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Enter item name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Price *</label>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value) || 0})}
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Image URL</label>
              <Input
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded-lg"
              rows={3}
              placeholder="Enter item description..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tags</label>
            <Input
              value={formData.tags}
              onChange={(e) => setFormData({...formData, tags: e.target.value})}
              placeholder="vegetarian, spicy, popular (comma separated)"
            />
            <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" style={{ backgroundColor: roleColors.admin }} className="text-white flex-1">
              {item ? 'Update' : 'Add'} Item
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Admin Inventory
export const AdminInventory = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventoryItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showItemModal, setShowItemModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleAddItem = () => {
    setSelectedItem(null);
    setShowItemModal(true);
  };

  const handleEditItem = (item: InventoryItem) => {
    setSelectedItem(item);
    setShowItemModal(true);
  };

  const handleSaveItem = (itemData: Partial<InventoryItem>) => {
    if (selectedItem) {
      // Edit existing item
      setInventory(prev => prev.map(item => 
        item.id === selectedItem.id ? { ...item, ...itemData } : item
      ));
      toast.success('Inventory item updated successfully');
    } else {
      // Add new item
      const newItem: InventoryItem = {
        id: `INV${Date.now()}`,
        name: itemData.name || '',
        category: itemData.category || 'vegetables',
        currentQuantity: itemData.currentQuantity || 0,
        threshold: itemData.threshold || 0,
        unit: itemData.unit || 'lbs',
        vendor: itemData.vendor || '',
        status: 'safe',
        lastUpdated: new Date()
      };
      setInventory(prev => [...prev, newItem]);
      toast.success('Inventory item added successfully');
    }
    setShowItemModal(false);
  };

  const getStatusColor = (status: InventoryItem['status']) => {
    switch (status) {
      case 'safe': return 'bg-green-500 text-white';
      case 'low': return 'bg-yellow-500 text-white';
      case 'critical': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Inventory Management</h1>
              <p className="text-gray-600">Track stock levels and manage suppliers</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button onClick={handleAddItem} style={{ backgroundColor: roleColors.admin }} className="text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Items</p>
                  <p className="text-2xl font-semibold">{inventory.length}</p>
                </div>
                <Package className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Low Stock</p>
                  <p className="text-2xl font-semibold text-yellow-600">
                    {inventory.filter(item => item.status === 'low').length}
                  </p>
                </div>
                <AlertCircle className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Critical</p>
                  <p className="text-2xl font-semibold text-red-600">
                    {inventory.filter(item => item.status === 'critical').length}
                  </p>
                </div>
                <AlertCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Safe Stock</p>
                  <p className="text-2xl font-semibold text-green-600">
                    {inventory.filter(item => item.status === 'safe').length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search inventory..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">All Categories</option>
                  <option value="meat">Meat</option>
                  <option value="vegetables">Vegetables</option>
                  <option value="dairy">Dairy</option>
                  <option value="grains">Grains</option>
                  <option value="sauces">Sauces</option>
                  <option value="spices">Spices</option>
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">All Status</option>
                  <option value="safe">Safe</option>
                  <option value="low">Low</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Item</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Category</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Current Stock</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Threshold</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Vendor</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Last Updated</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredInventory.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">{item.name}</td>
                      <td className="px-6 py-4 text-gray-600 capitalize">{item.category}</td>
                      <td className="px-6 py-4">
                        <span className="font-medium">{item.currentQuantity}</span> {item.unit}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{item.threshold} {item.unit}</td>
                      <td className="px-6 py-4 text-gray-600">{item.vendor}</td>
                      <td className="px-6 py-4">
                        <Badge className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {item.lastUpdated.toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem onClick={() => handleEditItem(item)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Plus className="h-4 w-4 mr-2" />
                              Restock
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View History
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Item Modal */}
        {showItemModal && (
          <InventoryItemForm
            item={selectedItem}
            onSave={handleSaveItem}
            onCancel={() => setShowItemModal(false)}
          />
        )}
      </div>
    </div>
  );
};

// Inventory Item Form Component
const InventoryItemForm = ({ 
  item, 
  onSave, 
  onCancel 
}: { 
  item: InventoryItem | null;
  onSave: (data: Partial<InventoryItem>) => void;
  onCancel: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: item?.name || '',
    category: item?.category || 'vegetables',
    currentQuantity: item?.currentQuantity || 0,
    threshold: item?.threshold || 0,
    unit: item?.unit || 'lbs',
    vendor: item?.vendor || ''
  });

  const categories = ['meat', 'vegetables', 'dairy', 'grains', 'sauces', 'spices'];
  const units = ['lbs', 'kg', 'pieces', 'bottles', 'portions', 'liters'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || formData.currentQuantity < 0 || formData.threshold < 0) {
      toast.error('Please fill in all required fields with valid values');
      return;
    }
    
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">
            {item ? 'Edit Inventory Item' : 'Add Inventory Item'}
          </h2>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Item Name *</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Enter item name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value as InventoryItem['category']})}
                className="w-full p-2 border border-gray-300 rounded-lg"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category.charAt(0).toUpperCase() + category.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Current Quantity *</label>
              <Input
                type="number"
                min="0"
                value={formData.currentQuantity}
                onChange={(e) => setFormData({...formData, currentQuantity: parseInt(e.target.value) || 0})}
                placeholder="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Threshold *</label>
              <Input
                type="number"
                min="0"
                value={formData.threshold}
                onChange={(e) => setFormData({...formData, threshold: parseInt(e.target.value) || 0})}
                placeholder="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Unit</label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({...formData, unit: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg"
              >
                {units.map(unit => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Vendor</label>
            <Input
              value={formData.vendor}
              onChange={(e) => setFormData({...formData, vendor: e.target.value})}
              placeholder="Enter vendor name"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" style={{ backgroundColor: roleColors.admin }} className="text-white flex-1">
              {item ? 'Update' : 'Add'} Item
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Admin Vendors
export const AdminVendors = () => {
  const [vendors, setVendors] = useState([
    {
      id: 'v1',
      name: 'Fresh Farm Co',
      contact: 'John Smith',
      email: 'john@freshfarm.com',
      phone: '+1 (555) 123-4567',
      category: 'Produce',
      status: 'active',
      totalOrders: 156,
      avgDeliveryTime: '2 days',
      rating: 4.8
    },
    {
      id: 'v2',
      name: 'Dairy Direct',
      contact: 'Sarah Wilson',
      email: 'sarah@dairydirect.com',
      phone: '+1 (555) 234-5678',
      category: 'Dairy',
      status: 'active',
      totalOrders: 89,
      avgDeliveryTime: '1 day',
      rating: 4.9
    },
    {
      id: 'v3',
      name: 'Prime Meats',
      contact: 'Mike Johnson',
      email: 'mike@primemeats.com',
      phone: '+1 (555) 345-6789',
      category: 'Meat',
      status: 'inactive',
      totalOrders: 234,
      avgDeliveryTime: '3 days',
      rating: 4.2
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<any>(null);

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.contact.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || vendor.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleAddVendor = () => {
    setSelectedVendor(null);
    setShowVendorModal(true);
  };

  const handleEditVendor = (vendor: any) => {
    setSelectedVendor(vendor);
    setShowVendorModal(true);
  };

  const handleSaveVendor = (vendorData: any) => {
    if (selectedVendor) {
      // Edit existing vendor
      setVendors(prev => prev.map(vendor => 
        vendor.id === selectedVendor.id ? { ...vendor, ...vendorData } : vendor
      ));
      toast.success('Vendor updated successfully');
    } else {
      // Add new vendor
      const newVendor = {
        id: `v${Date.now()}`,
        name: vendorData.name || '',
        contact: vendorData.contact || '',
        email: vendorData.email || '',
        phone: vendorData.phone || '',
        category: vendorData.category || 'Other',
        status: 'active',
        totalOrders: 0,
        avgDeliveryTime: '0 days',
        rating: 0
      };
      setVendors(prev => [...prev, newVendor]);
      toast.success('Vendor added successfully');
    }
    setShowVendorModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Vendor Management</h1>
              <p className="text-gray-600">Manage suppliers and vendor relationships</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export List
              </Button>
              <Button onClick={handleAddVendor} style={{ backgroundColor: roleColors.admin }} className="text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Vendor
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Vendors</p>
                  <p className="text-2xl font-semibold">{vendors.length}</p>
                </div>
                <Building2 className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active</p>
                  <p className="text-2xl font-semibold text-green-600">
                    {vendors.filter(v => v.status === 'active').length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Rating</p>
                  <p className="text-2xl font-semibold">4.6</p>
                </div>
                <Star className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Orders</p>
                  <p className="text-2xl font-semibold">479</p>
                </div>
                <Package className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search vendors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="all">All Categories</option>
                <option value="Produce">Produce</option>
                <option value="Dairy">Dairy</option>
                <option value="Meat">Meat</option>
                <option value="Beverages">Beverages</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Vendors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVendors.map((vendor) => (
            <Card key={vendor.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg">{vendor.name}</h3>
                  <Badge className={vendor.status === 'active' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}>
                    {vendor.status}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <p className="text-sm text-gray-600">
                    <strong>Contact:</strong> {vendor.contact}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Email:</strong> {vendor.email}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Phone:</strong> {vendor.phone}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Category:</strong> {vendor.category}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                  <div>
                    <p className="text-lg font-semibold">{vendor.totalOrders}</p>
                    <p className="text-xs text-gray-600">Orders</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold">{vendor.avgDeliveryTime}</p>
                    <p className="text-xs text-gray-600">Avg Delivery</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold flex items-center justify-center gap-1">
                      {vendor.rating}
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    </p>
                    <p className="text-xs text-gray-600">Rating</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1" onClick={() => handleEditVendor(vendor)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Vendor Modal */}
        {showVendorModal && (
          <VendorForm
            vendor={selectedVendor}
            onSave={handleSaveVendor}
            onCancel={() => setShowVendorModal(false)}
          />
        )}
      </div>
    </div>
  );
};

// Vendor Form Component
const VendorForm = ({ 
  vendor, 
  onSave, 
  onCancel 
}: { 
  vendor: any;
  onSave: (data: any) => void;
  onCancel: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: vendor?.name || '',
    contact: vendor?.contact || '',
    email: vendor?.email || '',
    phone: vendor?.phone || '',
    category: vendor?.category || 'Other'
  });

  const categories = ['Produce', 'Dairy', 'Meat', 'Beverages', 'Other'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contact || !formData.email) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">
            {vendor ? 'Edit Vendor' : 'Add Vendor'}
          </h2>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Vendor Name *</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Enter vendor name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Contact Person *</label>
              <Input
                value={formData.contact}
                onChange={(e) => setFormData({...formData, contact: e.target.value})}
                placeholder="Enter contact person name"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email *</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Enter email address"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded-lg"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" style={{ backgroundColor: roleColors.admin }} className="text-white flex-1">
              {vendor ? 'Update' : 'Add'} Vendor
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Admin Reports
export const AdminReports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [reportType, setReportType] = useState('sales');

  const salesReportData = [
    { date: 'Jan', revenue: 45000, orders: 320, avgOrder: 140.63 },
    { date: 'Feb', revenue: 52000, orders: 380, avgOrder: 136.84 },
    { date: 'Mar', revenue: 48000, orders: 360, avgOrder: 133.33 },
    { date: 'Apr', revenue: 61000, orders: 420, avgOrder: 145.24 },
    { date: 'May', revenue: 55000, orders: 390, avgOrder: 141.03 },
    { date: 'Jun', revenue: 67000, orders: 450, avgOrder: 148.89 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Reports & Analytics</h1>
              <p className="text-gray-600">Analyze business performance and trends</p>
            </div>
            <div className="flex gap-3">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <Button style={{ backgroundColor: roleColors.admin }} className="text-white">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>

        {/* Report Type Tabs */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex gap-2 overflow-x-auto">
              {[
                { id: 'sales', label: 'Sales Report' },
                { id: 'inventory', label: 'Inventory Report' },
                { id: 'staff', label: 'Staff Performance' },
                { id: 'customer', label: 'Customer Analytics' }
              ].map(tab => (
                <Button
                  key={tab.id}
                  variant={reportType === tab.id ? "default" : "outline"}
                  onClick={() => setReportType(tab.id)}
                  className="whitespace-nowrap"
                  style={reportType === tab.id ? { backgroundColor: roleColors.admin } : {}}
                >
                  {tab.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* KPI Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-semibold">$328,000</p>
                  <p className="text-sm text-green-600 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    +12.5%
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Orders</p>
                  <p className="text-2xl font-semibold">2,320</p>
                  <p className="text-sm text-green-600 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    +8.2%
                  </p>
                </div>
                <ShoppingCart className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Order Value</p>
                  <p className="text-2xl font-semibold">$141.38</p>
                  <p className="text-sm text-green-600 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    +3.7%
                  </p>
                </div>
                <Target className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Customer Satisfaction</p>
                  <p className="text-2xl font-semibold">4.8</p>
                  <p className="text-sm text-green-600 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    +0.3
                  </p>
                </div>
                <Star className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesReportData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}`, 'Revenue']} />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke={roleColors.admin} 
                      strokeWidth={3}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Order Volume</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesReportData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="orders" fill={roleColors.admin} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Table */}
        <Card>
          <CardHeader>
            <CardTitle>Detailed Sales Report</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Period</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Revenue</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Orders</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Avg Order Value</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Growth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {salesReportData.map((row, index) => (
                    <tr key={row.date} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">{row.date}</td>
                      <td className="px-6 py-4">${row.revenue.toLocaleString()}</td>
                      <td className="px-6 py-4">{row.orders}</td>
                      <td className="px-6 py-4">${row.avgOrder.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className="text-green-600 flex items-center gap-1">
                          <TrendingUp className="h-4 w-4" />
                          +{(Math.random() * 10 + 2).toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Admin Settings
export const AdminSettings = () => {
  const [activeSection, setActiveSection] = useState('general');

  const settingSections = [
    { id: 'general', label: 'General Settings', icon: Settings },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'integrations', label: 'Integrations', icon: Building2 },
    { id: 'backup', label: 'Backup & Recovery', icon: Package }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">System Settings</h1>
          <p className="text-gray-600">Configure system preferences and security settings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Settings Navigation */}
          <Card>
            <CardContent className="p-4">
              <nav className="space-y-2">
                {settingSections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                        activeSection === section.id
                          ? 'text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                      style={{
                        backgroundColor: activeSection === section.id ? roleColors.admin : 'transparent'
                      }}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{section.label}</span>
                    </button>
                  );
                })}
              </nav>
            </CardContent>
          </Card>

          {/* Settings Content */}
          <div className="lg:col-span-3">
            {activeSection === 'general' && (
              <Card>
                <CardHeader>
                  <CardTitle>General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">System Name</label>
                    <Input defaultValue="RestaurantOS" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Time Zone</label>
                    <select className="w-full p-2 border border-gray-300 rounded-lg">
                      <option>America/New_York</option>
                      <option>America/Los_Angeles</option>
                      <option>Europe/London</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Default Currency</label>
                    <select className="w-full p-2 border border-gray-300 rounded-lg">
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>GBP (£)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Date Format</label>
                    <select className="w-full p-2 border border-gray-300 rounded-lg">
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>
                  <Button style={{ backgroundColor: roleColors.admin }} className="text-white">
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            )}

            {activeSection === 'security' && (
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked />
                      <span>Require two-factor authentication</span>
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked />
                      <span>Force password reset every 90 days</span>
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Session Timeout (minutes)</label>
                    <Input type="number" defaultValue="30" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Maximum Login Attempts</label>
                    <Input type="number" defaultValue="5" />
                  </div>
                  <Button style={{ backgroundColor: roleColors.admin }} className="text-white">
                    Save Security Settings
                  </Button>
                </CardContent>
              </Card>
            )}

            {activeSection === 'notifications' && (
              <Card>
                <CardHeader>
                  <CardTitle>Notification Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Email Notifications</h3>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3">
                        <input type="checkbox" defaultChecked />
                        <span>New user registrations</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input type="checkbox" defaultChecked />
                        <span>System alerts</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input type="checkbox" />
                        <span>Daily reports</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium mb-3">Push Notifications</h3>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3">
                        <input type="checkbox" defaultChecked />
                        <span>Critical alerts</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input type="checkbox" />
                        <span>Order updates</span>
                      </label>
                    </div>
                  </div>
                  <Button style={{ backgroundColor: roleColors.admin }} className="text-white">
                    Save Notification Settings
                  </Button>
                </CardContent>
              </Card>
            )}

            {activeSection === 'integrations' && (
              <Card>
                <CardHeader>
                  <CardTitle>Third-party Integrations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">Payment Gateway</h3>
                        <p className="text-sm text-gray-600">Stripe payment processing</p>
                      </div>
                      <Badge className="bg-green-500 text-white">Connected</Badge>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">Email Service</h3>
                        <p className="text-sm text-gray-600">SendGrid for notifications</p>
                      </div>
                      <Badge className="bg-green-500 text-white">Connected</Badge>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">Analytics</h3>
                        <p className="text-sm text-gray-600">Google Analytics integration</p>
                      </div>
                      <Badge className="bg-gray-500 text-white">Not Connected</Badge>
                    </div>
                  </div>
                  <Button style={{ backgroundColor: roleColors.admin }} className="text-white">
                    Manage Integrations
                  </Button>
                </CardContent>
              </Card>
            )}

            {activeSection === 'backup' && (
              <Card>
                <CardHeader>
                  <CardTitle>Backup & Recovery</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Automatic Backups</h3>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked />
                      <span>Enable daily backups</span>
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Backup Retention (days)</label>
                    <Input type="number" defaultValue="30" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Backup</label>
                    <p className="text-sm text-gray-600">Today at 3:00 AM</p>
                  </div>
                  <div className="flex gap-3">
                    <Button style={{ backgroundColor: roleColors.admin }} className="text-white">
                      Create Backup Now
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download Backup
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};