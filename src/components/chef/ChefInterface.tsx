import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Progress } from '../ui/progress';
import { 
  ChefHat,
  Clock,
  CheckCircle,
  AlertCircle,
  Package,
  Flame,
  Users,
  BarChart3,
  Settings,
  User,
  Play,
  Pause,
  Square,
  Eye,
  RefreshCw,
  Timer,
  Thermometer,
  Utensils,
  MessageSquare,
  LogOut
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

// Types
interface ChefOrder {
  id: string;
  tableNumber: number;
  items: ChefDish[];
  status: 'new' | 'in_progress' | 'ready';
  createdAt: Date;
  estimatedTime: number;
  priority: 'normal' | 'high';
  allergens: string[];
  notes?: string;
}

interface ChefDish {
  id: string;
  name: string;
  status: 'not_started' | 'cooking' | 'ready';
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  allergens: string[];
  notes?: string;
  startedAt?: Date;
}

interface InventoryAlert {
  id: string;
  item: string;
  currentQuantity: number;
  threshold: number;
  unit: string;
  urgency: 'low' | 'medium' | 'high';
}

interface KitchenTimer {
  id: string;
  dishId: string;
  dishName: string;
  startTime: Date;
  duration: number; // in minutes
  status: 'running' | 'paused' | 'completed';
}

// Mock Data
const mockOrders: ChefOrder[] = [
  {
    id: 'ORD001',
    tableNumber: 3,
    items: [
      {
        id: 'dish1',
        name: 'Margherita Pizza',
        status: 'cooking',
        ingredients: ['Pizza dough', 'Tomato sauce', 'Mozzarella', 'Basil'],
        instructions: ['Preheat oven to 450°F', 'Spread sauce evenly', 'Add cheese and basil', 'Bake for 12-15 minutes'],
        prepTime: 15,
        allergens: ['Gluten', 'Dairy'],
        startedAt: new Date(Date.now() - 8 * 60 * 1000)
      },
      {
        id: 'dish2',
        name: 'Caesar Salad',
        status: 'ready',
        ingredients: ['Romaine lettuce', 'Parmesan', 'Croutons', 'Caesar dressing'],
        instructions: ['Chop lettuce', 'Toss with dressing', 'Add croutons and cheese'],
        prepTime: 5,
        allergens: ['Dairy', 'Eggs']
      }
    ],
    status: 'in_progress',
    createdAt: new Date(Date.now() - 15 * 60 * 1000),
    estimatedTime: 7,
    priority: 'normal',
    allergens: ['Gluten', 'Dairy', 'Eggs']
  },
  {
    id: 'ORD002',
    tableNumber: 7,
    items: [
      {
        id: 'dish3',
        name: 'Beef Steak',
        status: 'cooking',
        ingredients: ['Ribeye steak', 'Salt', 'Pepper', 'Garlic', 'Butter'],
        instructions: ['Season steak', 'Heat pan to high', 'Sear 4 minutes each side', 'Rest for 5 minutes'],
        prepTime: 12,
        allergens: [],
        startedAt: new Date(Date.now() - 5 * 60 * 1000)
      },
      {
        id: 'dish4',
        name: 'Garlic Mashed Potatoes',
        status: 'not_started',
        ingredients: ['Potatoes', 'Butter', 'Cream', 'Garlic', 'Salt'],
        instructions: ['Boil potatoes', 'Mash with butter and cream', 'Add roasted garlic'],
        prepTime: 20,
        allergens: ['Dairy']
      }
    ],
    status: 'in_progress',
    createdAt: new Date(Date.now() - 10 * 60 * 1000),
    estimatedTime: 15,
    priority: 'high',
    allergens: ['Dairy']
  },
  {
    id: 'ORD003',
    tableNumber: 12,
    items: [
      {
        id: 'dish5',
        name: 'Grilled Salmon',
        status: 'not_started',
        ingredients: ['Salmon fillet', 'Lemon', 'Herbs', 'Olive oil'],
        instructions: ['Season salmon', 'Grill 6 minutes per side', 'Finish with lemon'],
        prepTime: 12,
        allergens: ['Fish']
      }
    ],
    status: 'new',
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    estimatedTime: 12,
    priority: 'normal',
    allergens: ['Fish']
  }
];

const mockInventoryAlerts: InventoryAlert[] = [
  { id: 'inv1', item: 'Tomatoes', currentQuantity: 5, threshold: 20, unit: 'lbs', urgency: 'high' },
  { id: 'inv2', item: 'Olive Oil', currentQuantity: 2, threshold: 5, unit: 'bottles', urgency: 'high' },
  { id: 'inv3', item: 'Garlic', currentQuantity: 8, threshold: 15, unit: 'lbs', urgency: 'medium' },
  { id: 'inv4', item: 'Basil', currentQuantity: 12, threshold: 20, unit: 'bunches', urgency: 'low' }
];

const roleColors = {
  chef: '#F59E0B'
};

// Components
const ChefQueue = ({ 
  orders, 
  setOrders, 
  timers, 
  setTimers 
}: { 
  orders: ChefOrder[]; 
  setOrders: (orders: ChefOrder[]) => void;
  timers: KitchenTimer[];
  setTimers: (timers: KitchenTimer[]) => void;
}) => {
  const [selectedOrder, setSelectedOrder] = useState<ChefOrder | null>(null);

  const updateDishStatus = (orderId: string, dishId: string, newStatus: ChefDish['status']) => {
    setOrders(orders.map(order => {
      if (order.id === orderId) {
        const updatedItems = order.items.map(dish => {
          if (dish.id === dishId) {
            const updatedDish = { 
              ...dish, 
              status: newStatus,
              startedAt: newStatus === 'cooking' ? new Date() : dish.startedAt
            };

            // Start timer if cooking
            if (newStatus === 'cooking' && dish.status !== 'cooking') {
              const newTimer: KitchenTimer = {
                id: `timer_${dishId}`,
                dishId,
                dishName: dish.name,
                startTime: new Date(),
                duration: dish.prepTime,
                status: 'running'
              };
              setTimers([...timers, newTimer]);
            }

            return updatedDish;
          }
          return dish;
        });

        // Update order status based on dishes
        const allReady = updatedItems.every(dish => dish.status === 'ready');
        const anyInProgress = updatedItems.some(dish => dish.status === 'cooking');
        
        return {
          ...order,
          items: updatedItems,
          status: allReady ? 'ready' : anyInProgress ? 'in_progress' : 'new'
        };
      }
      return order;
    }));

    const statusText = newStatus === 'cooking' ? 'started' : newStatus === 'ready' ? 'completed' : 'reset';
    toast.success(`Dish ${statusText}`);
  };

  const getPriorityColor = (priority: ChefOrder['priority']) => {
    return priority === 'high' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white';
  };

  const getStatusColor = (status: ChefOrder['status']) => {
    switch (status) {
      case 'new': return 'bg-blue-500 text-white';
      case 'in_progress': return 'bg-orange-500 text-white';
      case 'ready': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getDishStatusColor = (status: ChefDish['status']) => {
    switch (status) {
      case 'not_started': return 'bg-gray-500 text-white';
      case 'cooking': return 'bg-orange-500 text-white';
      case 'ready': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold">Kitchen Queue</h1>
          <RefreshCw className="h-5 w-5 text-gray-600" />
        </div>

        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="overflow-hidden">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-medium">Order #{order.id}</h3>
                    <p className="text-sm text-gray-600">
                      Table {order.tableNumber} • {order.createdAt.toLocaleTimeString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getPriorityColor(order.priority)}>
                      {order.priority}
                    </Badge>
                    <Badge className={getStatusColor(order.status)}>
                      {order.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>

                {order.estimatedTime > 0 && (
                  <div className="mb-4 p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-600" />
                      <span className="text-sm font-medium text-orange-800">
                        {order.estimatedTime} min remaining
                      </span>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {order.items.map((dish) => {
                    const timer = timers.find(t => t.dishId === dish.id);
                    const timeElapsed = dish.startedAt 
                      ? Math.floor((Date.now() - dish.startedAt.getTime()) / 60000)
                      : 0;

                    return (
                      <div key={dish.id} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-medium">{dish.name}</h4>
                            <p className="text-sm text-gray-600">Prep time: {dish.prepTime} min</p>
                            {dish.startedAt && (
                              <p className="text-sm text-orange-600">
                                Cooking for {timeElapsed} min
                              </p>
                            )}
                          </div>
                          <Badge className={getDishStatusColor(dish.status)}>
                            {dish.status.replace('_', ' ')}
                          </Badge>
                        </div>

                        {dish.allergens.length > 0 && (
                          <div className="mb-2">
                            <p className="text-sm text-red-600">
                              ⚠️ Allergens: {dish.allergens.join(', ')}
                            </p>
                          </div>
                        )}

                        {dish.notes && (
                          <div className="mb-2 p-2 bg-yellow-50 rounded">
                            <p className="text-sm text-yellow-800">Note: {dish.notes}</p>
                          </div>
                        )}

                        <div className="flex gap-2">
                          {dish.status === 'not_started' && (
                            <Button 
                              size="sm"
                              style={{ backgroundColor: roleColors.chef }}
                              onClick={() => updateDishStatus(order.id, dish.id, 'cooking')}
                            >
                              <Play className="h-4 w-4 mr-2" />
                              Start
                            </Button>
                          )}
                          
                          {dish.status === 'cooking' && (
                            <Button 
                              size="sm"
                              style={{ backgroundColor: roleColors.chef }}
                              onClick={() => updateDishStatus(order.id, dish.id, 'ready')}
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Complete
                            </Button>
                          )}

                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setSelectedOrder(order)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Details
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Order #{selectedOrder.id} Details</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(null)}>
                  ✕
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedOrder.items.map((dish) => (
                  <div key={dish.id} className="border rounded-lg p-3">
                    <h4 className="font-medium mb-2">{dish.name}</h4>
                    
                    <div className="mb-3">
                      <h5 className="text-sm font-medium mb-1">Ingredients:</h5>
                      <ul className="text-sm text-gray-600 list-disc list-inside">
                        {dish.ingredients.map((ingredient, idx) => (
                          <li key={idx}>{ingredient}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="text-sm font-medium mb-1">Instructions:</h5>
                      <ol className="text-sm text-gray-600 list-decimal list-inside">
                        {dish.instructions.map((instruction, idx) => (
                          <li key={idx}>{instruction}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

const ChefTimers = ({ timers, setTimers }: { timers: KitchenTimer[]; setTimers: (timers: KitchenTimer[]) => void }) => {
  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(timers.map(timer => {
        if (timer.status === 'running') {
          const elapsed = Math.floor((Date.now() - timer.startTime.getTime()) / 60000);
          if (elapsed >= timer.duration) {
            toast.success(`${timer.dishName} timer completed!`);
            return { ...timer, status: 'completed' };
          }
        }
        return timer;
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [timers, setTimers]);

  const toggleTimer = (timerId: string) => {
    setTimers(timers.map(timer => {
      if (timer.id === timerId) {
        return {
          ...timer,
          status: timer.status === 'running' ? 'paused' : 'running',
          startTime: timer.status === 'paused' ? new Date() : timer.startTime
        };
      }
      return timer;
    }));
  };

  const removeTimer = (timerId: string) => {
    setTimers(timers.filter(timer => timer.id !== timerId));
  };

  const getTimeRemaining = (timer: KitchenTimer) => {
    if (timer.status === 'completed') return 0;
    const elapsed = Math.floor((Date.now() - timer.startTime.getTime()) / 60000);
    return Math.max(0, timer.duration - elapsed);
  };

  const getTimerColor = (timer: KitchenTimer) => {
    const remaining = getTimeRemaining(timer);
    if (timer.status === 'completed') return 'bg-green-500 text-white';
    if (remaining <= 2) return 'bg-red-500 text-white';
    if (remaining <= 5) return 'bg-orange-500 text-white';
    return 'bg-blue-500 text-white';
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <h1 className="text-xl font-semibold mb-6">Kitchen Timers</h1>

        {timers.length === 0 ? (
          <div className="text-center py-12">
            <Timer className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No active timers</h3>
            <p className="text-gray-600">Timers will appear here when you start cooking dishes</p>
          </div>
        ) : (
          <div className="space-y-4">
            {timers.map((timer) => {
              const remaining = getTimeRemaining(timer);
              const progress = ((timer.duration - remaining) / timer.duration) * 100;

              return (
                <Card key={timer.id} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-medium">{timer.dishName}</h3>
                        <p className="text-sm text-gray-600">
                          {timer.duration} min total
                        </p>
                      </div>
                      <Badge className={getTimerColor(timer)}>
                        {timer.status === 'completed' ? 'Done!' : `${remaining} min`}
                      </Badge>
                    </div>

                    <Progress value={progress} className="mb-4" />

                    <div className="flex gap-2">
                      {timer.status !== 'completed' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => toggleTimer(timer.id)}
                        >
                          {timer.status === 'running' ? (
                            <>
                              <Pause className="h-4 w-4 mr-2" />
                              Pause
                            </>
                          ) : (
                            <>
                              <Play className="h-4 w-4 mr-2" />
                              Resume
                            </>
                          )}
                        </Button>
                      )}
                      
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => removeTimer(timer.id)}
                      >
                        <Square className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const ChefInventory = ({ alerts }: { alerts: InventoryAlert[] }) => {
  const getUrgencyColor = (urgency: InventoryAlert['urgency']) => {
    switch (urgency) {
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-orange-500 text-white';
      case 'low': return 'bg-yellow-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getUrgencyIcon = (urgency: InventoryAlert['urgency']) => {
    switch (urgency) {
      case 'high': return <AlertCircle className="h-5 w-5" />;
      case 'medium': return <AlertCircle className="h-5 w-5" />;
      case 'low': return <Package className="h-5 w-5" />;
      default: return <Package className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <h1 className="text-xl font-semibold mb-6">Inventory Alerts</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-red-600">
                {alerts.filter(a => a.urgency === 'high').length}
              </p>
              <p className="text-sm text-gray-600">Critical</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-orange-600">
                {alerts.filter(a => a.urgency === 'medium').length}
              </p>
              <p className="text-sm text-gray-600">Medium</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {alerts.filter(a => a.urgency === 'low').length}
              </p>
              <p className="text-sm text-gray-600">Low</p>
            </CardContent>
          </Card>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {alerts
            .sort((a, b) => {
              const urgencyOrder = { high: 3, medium: 2, low: 1 };
              return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
            })
            .map((alert) => (
              <Card key={alert.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getUrgencyIcon(alert.urgency)}
                      <div>
                        <h3 className="font-medium">{alert.item}</h3>
                        <p className="text-sm text-gray-600">
                          {alert.currentQuantity} {alert.unit} remaining
                        </p>
                        <p className="text-sm text-gray-600">
                          Threshold: {alert.threshold} {alert.unit}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getUrgencyColor(alert.urgency)}>
                        {alert.urgency.toUpperCase()}
                      </Badge>
                      <div className="mt-2">
                        <Progress 
                          value={(alert.currentQuantity / alert.threshold) * 100} 
                          className="w-24 h-2"
                        />
                      </div>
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

const ChefProfile = ({ onLogout }: { onLogout: () => void }) => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6">
        <div className="text-center mb-6">
          <Avatar className="w-20 h-20 mx-auto mb-4">
            <AvatarFallback className="text-2xl">MC</AvatarFallback>
          </Avatar>
          <h1 className="text-xl font-semibold">Marcus Chen</h1>
          <p className="text-gray-600">Head Chef • Evening Shift</p>
        </div>

        {/* Shift Info */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-medium mb-3">Current Shift</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Start Time</span>
                <span>2:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">End Time</span>
                <span>10:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Hours Worked</span>
                <span>4.5 hrs</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Kitchen Stats */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-medium mb-3">Today's Kitchen Performance</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: roleColors.chef }}>28</p>
                <p className="text-sm text-gray-600">Orders Completed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: roleColors.chef }}>18</p>
                <p className="text-sm text-gray-600">Avg Prep Time</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: roleColors.chef }}>96%</p>
                <p className="text-sm text-gray-600">On-time Rate</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: roleColors.chef }}>4.9</p>
                <p className="text-sm text-gray-600">Quality Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Kitchen Temperature */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-medium mb-3 flex items-center gap-2">
              <Thermometer className="h-5 w-5" />
              Kitchen Status
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Grill Temperature</span>
                <Badge style={{ backgroundColor: roleColors.chef, color: 'white' }}>450°F</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Oven 1</span>
                <Badge style={{ backgroundColor: roleColors.chef, color: 'white' }}>375°F</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Fryer</span>
                <Badge style={{ backgroundColor: roleColors.chef, color: 'white' }}>350°F</Badge>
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
            Kitchen Chat
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Settings className="h-5 w-5 mr-3" />
            Equipment Settings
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

// Tablet Bottom Navigation
const BottomNavigation = ({ activeTab, onTabChange }: { 
  activeTab: string; 
  onTabChange: (tab: string) => void; 
}) => {
  const navItems = [
    { id: 'queue', label: 'Queue', icon: ChefHat },
    { id: 'timers', label: 'Timers', icon: Clock },
    { id: 'inventory', label: 'Inventory', icon: Package },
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
              className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors ${
                isActive ? 'text-white' : 'text-gray-600'
              }`}
              style={{
                backgroundColor: isActive ? roleColors.chef : 'transparent'
              }}
            >
              <Icon className="h-6 w-6" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Main Chef Interface
export const ChefInterface = ({ onLogout }: { onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState('queue');
  const [orders, setOrders] = useState<ChefOrder[]>(mockOrders);
  const [timers, setTimers] = useState<KitchenTimer[]>([]);
  const [inventoryAlerts] = useState<InventoryAlert[]>(mockInventoryAlerts);

  const renderContent = () => {
    switch (activeTab) {
      case 'queue':
        return <ChefQueue orders={orders} setOrders={setOrders} timers={timers} setTimers={setTimers} />;
      case 'timers':
        return <ChefTimers timers={timers} setTimers={setTimers} />;
      case 'inventory':
        return <ChefInventory alerts={inventoryAlerts} />;
      case 'profile':
        return <ChefProfile onLogout={onLogout} />;
      default:
        return <ChefQueue orders={orders} setOrders={setOrders} timers={timers} setTimers={setTimers} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderContent()}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};