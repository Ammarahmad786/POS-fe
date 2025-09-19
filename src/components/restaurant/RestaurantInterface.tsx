import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Building2,
  Users,
  LayoutDashboard,
  User,
  Target,
  CreditCard,
  Save,
  Plus,
  Edit,
  Trash2,
  Search,
  Download,
  TrendingUp,
  TrendingDown,
  MessageSquare,
  TableProperties,
  ClipboardList,
  BarChart3,
  Eye,
  Send,
  Gift,
  Percent,
  Star
} from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Types
interface RestaurantInfo {
  id: string;
  name: string;
  logo?: string;
  address: string;
  phone: string;
  email: string;
  timezone: string;
  currency: string;
  language: string;
  taxRate: number;
}

interface RestaurantHours {
  [key: string]: {
    open: string;
    close: string;
    isClosed: boolean;
  };
}

interface RestaurantLocation {
  id: string;
  name: string;
  address: string;
  phone: string;
  isMain: boolean;
}

interface Employee {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'waiter' | 'chef' | 'admin' | 'restaurant';
  shiftStart: string;
  shiftEnd: string;
  status: 'active' | 'inactive';
  avatar?: string;
  notes?: string;
}

interface Customer {
  id: string;
  name: string;
  email: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  points: number;
  visits: number;
  lastOrderAt: Date;
  totalSpent: number;
  avatar?: string;
}

interface Campaign {
  id: string;
  name: string;
  status: 'draft' | 'scheduled' | 'sent';
  audience: string;
  subject: string;
  content: string;
  scheduledAt?: Date;
  sentAt?: Date;
  metrics: {
    sent: number;
    opened: number;
    clicked: number;
    redeemed: number;
  };
}

interface KPI {
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'neutral';
}

interface POSItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
}

interface POSLineItem extends POSItem {
  quantity: number;
  discount: number;
  total: number;
}

// Mock Data
const mockRestaurantInfo: RestaurantInfo = {
  id: 'rest_001',
  name: 'Bella Vista Restaurant',
  address: '123 Main Street, Downtown, NY 10001',
  phone: '+1 (555) 123-4567',
  email: 'info@bellavista.com',
  timezone: 'America/New_York',
  currency: 'USD',
  language: 'en',
  taxRate: 8.5
};

const mockRestaurantHours: RestaurantHours = {
  monday: { open: '11:00', close: '22:00', isClosed: false },
  tuesday: { open: '11:00', close: '22:00', isClosed: false },
  wednesday: { open: '11:00', close: '22:00', isClosed: false },
  thursday: { open: '11:00', close: '23:00', isClosed: false },
  friday: { open: '11:00', close: '23:00', isClosed: false },
  saturday: { open: '10:00', close: '23:00', isClosed: false },
  sunday: { open: '10:00', close: '21:00', isClosed: false }
};

const mockLocations: RestaurantLocation[] = [
  {
    id: 'loc_001',
    name: 'Main Location',
    address: '123 Main Street, Downtown, NY 10001',
    phone: '+1 (555) 123-4567',
    isMain: true
  },
  {
    id: 'loc_002',
    name: 'West Side Branch',
    address: '456 West Ave, West Side, NY 10002',
    phone: '+1 (555) 234-5678',
    isMain: false
  }
];

const mockEmployees: Employee[] = [
  {
    id: 'emp_001',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@bellavista.com',
    role: 'waiter',
    shiftStart: '09:00',
    shiftEnd: '17:00',
    status: 'active',
    notes: 'Team lead for front of house'
  },
  {
    id: 'emp_002',
    name: 'Marcus Chen',
    email: 'marcus.chen@bellavista.com',
    role: 'chef',
    shiftStart: '10:00',
    shiftEnd: '22:00',
    status: 'active',
    notes: 'Specializes in Italian cuisine'
  },
  {
    id: 'emp_003',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@bellavista.com',
    role: 'waiter',
    shiftStart: '17:00',
    shiftEnd: '01:00',
    status: 'active'
  },
  {
    id: 'emp_004',
    name: 'David Kim',
    email: 'david.kim@bellavista.com',
    role: 'chef',
    shiftStart: '14:00',
    shiftEnd: '22:00',
    status: 'inactive',
    notes: 'On leave'
  }
];

const mockCustomers: Customer[] = [
  {
    id: 'cust_001',
    name: 'John Smith',
    email: 'john.smith@email.com',
    tier: 'Gold',
    points: 1250,
    visits: 23,
    lastOrderAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    totalSpent: 980.50
  },
  {
    id: 'cust_002',
    name: 'Maria Garcia',
    email: 'maria.garcia@email.com',
    tier: 'Platinum',
    points: 2890,
    visits: 45,
    lastOrderAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    totalSpent: 2140.25
  },
  {
    id: 'cust_003',
    name: 'Robert Wilson',
    email: 'robert.wilson@email.com',
    tier: 'Silver',
    points: 750,
    visits: 12,
    lastOrderAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    totalSpent: 450.75
  }
];

const mockCampaigns: Campaign[] = [
  {
    id: 'camp_001',
    name: 'Summer Special Menu',
    status: 'sent',
    audience: 'All Customers',
    subject: '🌞 New Summer Menu Available Now!',
    content: 'Discover our fresh summer dishes with seasonal ingredients...',
    scheduledAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    sentAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    metrics: {
      sent: 2450,
      opened: 1840,
      clicked: 625,
      redeemed: 180
    }
  },
  {
    id: 'camp_002',
    name: 'VIP Weekend Promotion',
    status: 'scheduled',
    audience: 'Gold & Platinum',
    subject: '🎉 Exclusive Weekend Offer for VIP Members',
    content: 'Enjoy 20% off this weekend as our valued VIP customer...',
    scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    metrics: {
      sent: 0,
      opened: 0,
      clicked: 0,
      redeemed: 0
    }
  }
];

const mockKPIs: KPI[] = [
  {
    label: 'Total Orders',
    value: '1,247',
    change: 12.5,
    trend: 'up'
  },
  {
    label: 'Avg Table Turnover',
    value: '2.3x',
    change: -3.2,
    trend: 'down'
  },
  {
    label: 'Staff Utilization',
    value: '87%',
    change: 5.1,
    trend: 'up'
  },
  {
    label: 'On-time Orders',
    value: '94%',
    change: 2.8,
    trend: 'up'
  }
];

const mockPOSItems: POSItem[] = [
  { id: '1', name: 'Margherita Pizza', price: 16.99, category: 'Pizza' },
  { id: '2', name: 'Pepperoni Pizza', price: 19.99, category: 'Pizza' },
  { id: '3', name: 'Caesar Salad', price: 12.99, category: 'Salads' },
  { id: '4', name: 'Classic Burger', price: 14.99, category: 'Burgers' },
  { id: '5', name: 'Spaghetti Carbonara', price: 18.99, category: 'Pasta' },
  { id: '6', name: 'Chocolate Cake', price: 8.99, category: 'Desserts' }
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

const roleColors = {
  restaurant: '#3B82F6'
};

// Restaurant Manager Components

export const RestaurantProfile = ({ 
  restaurantInfo, 
  setRestaurantInfo, 
  restaurantHours, 
  setRestaurantHours, 
  locations, 
  setLocations 
}: {
  restaurantInfo?: RestaurantInfo;
  setRestaurantInfo?: (info: RestaurantInfo) => void;
  restaurantHours?: RestaurantHours;
  setRestaurantHours?: (hours: RestaurantHours) => void;
  locations?: RestaurantLocation[];
  setLocations?: (locations: RestaurantLocation[]) => void;
}) => {
  const [activeTab, setActiveTab] = useState('info');
  const [localRestaurantInfo, setLocalRestaurantInfo] = useState(restaurantInfo || mockRestaurantInfo);
  const [localRestaurantHours, setLocalRestaurantHours] = useState(restaurantHours || mockRestaurantHours);
  const [localLocations, setLocalLocations] = useState(locations || mockLocations);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Restaurant Profile</h1>
          <p className="text-gray-600">Manage your restaurant information and settings</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="info">Restaurant Info</TabsTrigger>
            <TabsTrigger value="hours">Operating Hours</TabsTrigger>
            <TabsTrigger value="locations">Locations</TabsTrigger>
          </TabsList>

          <TabsContent value="info">
            <Card>
              <CardHeader>
                <CardTitle>Restaurant Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Restaurant Name</label>
                    <Input
                      value={localRestaurantInfo.name}
                      onChange={(e) => setLocalRestaurantInfo({...localRestaurantInfo, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <Input
                      value={localRestaurantInfo.phone}
                      onChange={(e) => setLocalRestaurantInfo({...localRestaurantInfo, phone: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Address</label>
                    <Input
                      value={localRestaurantInfo.address}
                      onChange={(e) => setLocalRestaurantInfo({...localRestaurantInfo, address: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input
                      type="email"
                      value={localRestaurantInfo.email}
                      onChange={(e) => setLocalRestaurantInfo({...localRestaurantInfo, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Tax Rate (%)</label>
                    <Input
                      type="number"
                      step="0.1"
                      value={localRestaurantInfo.taxRate}
                      onChange={(e) => setLocalRestaurantInfo({...localRestaurantInfo, taxRate: parseFloat(e.target.value)})}
                    />
                  </div>
                </div>
                <Button style={{ backgroundColor: roleColors.restaurant }} className="text-white">
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hours">
            <Card>
              <CardHeader>
                <CardTitle>Operating Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(localRestaurantHours).map(([day, hours]) => (
                    <div key={day} className="flex items-center gap-4">
                      <div className="w-24">
                        <span className="font-medium capitalize">{day}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          type="time"
                          value={hours.open}
                          onChange={(e) => setLocalRestaurantHours({
                            ...localRestaurantHours,
                            [day]: { ...hours, open: e.target.value }
                          })}
                          disabled={hours.isClosed}
                          className="w-32"
                        />
                        <span>to</span>
                        <Input
                          type="time"
                          value={hours.close}
                          onChange={(e) => setLocalRestaurantHours({
                            ...localRestaurantHours,
                            [day]: { ...hours, close: e.target.value }
                          })}
                          disabled={hours.isClosed}
                          className="w-32"
                        />
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={hours.isClosed}
                            onChange={(e) => setLocalRestaurantHours({
                              ...localRestaurantHours,
                              [day]: { ...hours, isClosed: e.target.checked }
                            })}
                          />
                          <span className="text-sm">Closed</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
                <Button style={{ backgroundColor: roleColors.restaurant }} className="text-white mt-6">
                  <Save className="h-4 w-4 mr-2" />
                  Save Hours
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="locations">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Restaurant Locations</CardTitle>
                  <Button size="sm" style={{ backgroundColor: roleColors.restaurant }} className="text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Location
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {localLocations.map((location) => (
                    <div key={location.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium flex items-center gap-2">
                            {location.name}
                            {location.isMain && <Badge>Main Location</Badge>}
                          </h3>
                          <p className="text-sm text-gray-600">{location.address}</p>
                          <p className="text-sm text-gray-600">{location.phone}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          {!location.isMain && (
                            <Button size="sm" variant="outline">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export const RestaurantEmployees = ({ employees, setEmployees }: {
  employees?: Employee[];
  setEmployees?: (employees: Employee[]) => void;
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showAddEmployee, setShowAddEmployee] = useState(false);
  const [localEmployees] = useState(employees || mockEmployees);

  const filteredEmployees = localEmployees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || employee.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Employee Management</h1>
              <p className="text-gray-600">Manage staff schedules and roles</p>
            </div>
            <Button onClick={() => setShowAddEmployee(true)} style={{ backgroundColor: roleColors.restaurant }} className="text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Employee
            </Button>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search employees..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="all">All Roles</option>
                <option value="waiter">Waiter</option>
                <option value="chef">Chef</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((employee) => (
            <Card key={employee.id}>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar>
                    <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">{employee.name}</h3>
                    <p className="text-sm text-gray-600">{employee.email}</p>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Role:</span>
                    <Badge className={`${
                      employee.role === 'chef' ? 'bg-orange-500' :
                      employee.role === 'waiter' ? 'bg-green-500' : 'bg-blue-500'
                    } text-white`}>
                      {employee.role}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Shift:</span>
                    <span className="text-sm font-medium">{employee.shiftStart} - {employee.shiftEnd}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={employee.status === 'active' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}>
                      {employee.status}
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline">
                    <MessageSquare className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export const RestaurantOperations = ({ kpis }: { kpis?: KPI[] }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  const localKpis = kpis || mockKPIs;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Operations Dashboard</h1>
              <p className="text-gray-600">Monitor daily operations and performance</p>
            </div>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {localKpis.map((kpi, index) => (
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
                    <div className={`flex items-center gap-1 text-sm ${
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
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Sales Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockSalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value}`, 'Sales']} />
                    <Bar dataKey="sales" fill={roleColors.restaurant} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <TableProperties className="h-6 w-6" />
                  <span>Manage Tables</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <ClipboardList className="h-6 w-6" />
                  <span>View Orders</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Users className="h-6 w-6" />
                  <span>Staff Schedule</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <BarChart3 className="h-6 w-6" />
                  <span>Reports</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export const RestaurantCustomers = ({ customers }: { customers?: Customer[] }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const localCustomers = customers || mockCustomers;

  const filteredCustomers = localCustomers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTier = tierFilter === 'all' || customer.tier === tierFilter;
    return matchesSearch && matchesTier;
  });

  const getTierColor = (tier: Customer['tier']) => {
    switch (tier) {
      case 'Bronze': return 'bg-orange-600 text-white';
      case 'Silver': return 'bg-gray-500 text-white';
      case 'Gold': return 'bg-yellow-500 text-white';
      case 'Platinum': return 'bg-purple-600 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Customer Management</h1>
              <p className="text-gray-600">View and manage customer relationships</p>
            </div>
            <Button style={{ backgroundColor: roleColors.restaurant }} className="text-white">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search customers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <select
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="all">All Tiers</option>
                <option value="Bronze">Bronze</option>
                <option value="Silver">Silver</option>
                <option value="Gold">Gold</option>
                <option value="Platinum">Platinum</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCustomers.map((customer) => (
            <Card key={customer.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{customer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-medium">{customer.name}</h3>
                      <p className="text-sm text-gray-600">{customer.email}</p>
                    </div>
                  </div>
                  <Badge className={getTierColor(customer.tier)}>
                    {customer.tier}
                  </Badge>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Points:</span>
                    <span className="text-sm font-medium">{customer.points.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Visits:</span>
                    <span className="text-sm font-medium">{customer.visits}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Spent:</span>
                    <span className="text-sm font-medium">${customer.totalSpent.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Last Order:</span>
                    <span className="text-sm font-medium">{customer.lastOrderAt.toLocaleDateString()}</span>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="w-full">
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export const RestaurantMarketing = ({ campaigns, setCampaigns }: {
  campaigns?: Campaign[];
  setCampaigns?: (campaigns: Campaign[]) => void;
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const localCampaigns = campaigns || mockCampaigns;

  const getStatusColor = (status: Campaign['status']) => {
    switch (status) {
      case 'draft': return 'bg-gray-500 text-white';
      case 'scheduled': return 'bg-blue-500 text-white';
      case 'sent': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Marketing & Campaigns</h1>
              <p className="text-gray-600">Create and manage promotional campaigns</p>
            </div>
            <Button onClick={() => setShowCreateModal(true)} style={{ backgroundColor: roleColors.restaurant }} className="text-white">
              <Plus className="h-4 w-4 mr-2" />
              Create Campaign
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {localCampaigns.map((campaign) => (
                <Card key={campaign.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{campaign.name}</h3>
                        <p className="text-sm text-gray-600">{campaign.subject}</p>
                      </div>
                      <Badge className={getStatusColor(campaign.status)}>
                        {campaign.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600">{campaign.metrics.sent.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Sent</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">{campaign.metrics.opened.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Opened</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-purple-600">{campaign.metrics.clicked.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Clicked</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-orange-600">{campaign.metrics.redeemed.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Redeemed</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      {campaign.status === 'draft' && (
                        <Button size="sm" style={{ backgroundColor: roleColors.restaurant }} className="text-white">
                          <Send className="h-4 w-4 mr-2" />
                          Send
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Open Rate</span>
                      <span className="text-sm font-medium">75%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Click Rate</span>
                      <span className="text-sm font-medium">34%</span>
                    </div>
                    <Progress value={34} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Redemption Rate</span>
                      <span className="text-sm font-medium">12%</span>
                    </div>
                    <Progress value={12} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Templates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Gift className="h-4 w-4 mr-2" />
                    Birthday Special
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Percent className="h-4 w-4 mr-2" />
                    Discount Offer
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Star className="h-4 w-4 mr-2" />
                    New Menu Item
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export const RestaurantPOS = ({ posItems }: { posItems?: POSItem[] }) => {
  const [cart, setCart] = useState<POSLineItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const localPosItems = posItems || mockPOSItems;

  const categories = ['all', ...Array.from(new Set(localPosItems.map(item => item.category)))];
  const filteredItems = selectedCategory === 'all' 
    ? localPosItems 
    : localPosItems.filter(item => item.category === selectedCategory);

  const addToCart = (item: POSItem) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1, total: (cartItem.quantity + 1) * cartItem.price }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1, discount: 0, total: item.price }]);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.total - item.discount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Point of Sale</h1>
          <p className="text-gray-600">Process orders and manage transactions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {/* Category Tabs */}
            <div className="mb-6">
              <div className="flex gap-2 overflow-x-auto">
                {categories.map(category => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className="whitespace-nowrap"
                  >
                    {category === 'all' ? 'All Items' : category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredItems.map(item => (
                <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => addToCart(item)}>
                  <CardContent className="p-4 text-center">
                    <h3 className="font-medium mb-2">{item.name}</h3>
                    <p className="text-lg font-bold" style={{ color: roleColors.restaurant }}>
                      ${item.price.toFixed(2)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Cart */}
          <Card>
            <CardHeader>
              <CardTitle>Current Order</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-4 max-h-60 overflow-y-auto">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-600">x{item.quantity}</p>
                    </div>
                    <p className="font-medium">${item.total.toFixed(2)}</p>
                  </div>
                ))}
                {cart.length === 0 && (
                  <p className="text-gray-500 text-center py-8">No items in cart</p>
                )}
              </div>
              
              {cart.length > 0 && (
                <>
                  <div className="border-t pt-4">
                    <div className="flex justify-between mb-2">
                      <span>Subtotal:</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Tax (8.5%):</span>
                      <span>${(cartTotal * 0.085).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span>${(cartTotal * 1.085).toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mt-4">
                    <Button 
                      className="w-full" 
                      style={{ backgroundColor: roleColors.restaurant }} 
                      onClick={() => {
                        toast.success('Order processed successfully!');
                        setCart([]);
                      }}
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      Process Payment
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => setCart([])}>
                      Clear Order
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};