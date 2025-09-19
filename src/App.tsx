import React, { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Avatar, AvatarFallback } from './components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { 
  User, 
  LayoutDashboard,
  Users,
  Settings,
  BarChart3,
  Package,
  Building2,
  UserCheck,
  Target,
  CreditCard,
  ChefHat,
  Store,
  LogOut,
  PanelLeftClose,
  PanelLeft,
  Menu as MenuIcon
} from 'lucide-react';
import { motion } from 'motion/react';

// Import interface components
import { CustomerInterface } from './components/customer/CustomerInterface';
import { WaiterInterface } from './components/waiter/WaiterInterface';
import { ChefInterface } from './components/chef/ChefInterface';
import { 
  AdminDashboard, 
  AdminUsers, 
  AdminMenu, 
  AdminInventory, 
  AdminVendors, 
  AdminReports, 
  AdminSettings 
} from './components/admin/AdminInterface';
import { 
  RestaurantProfile, 
  RestaurantEmployees, 
  RestaurantOperations, 
  RestaurantCustomers, 
  RestaurantMarketing, 
  RestaurantPOS 
} from './components/restaurant/RestaurantInterface';

// Types
type UserRole = 'customer' | 'waiter' | 'chef' | 'admin' | 'restaurant';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

// Color scheme for roles
const roleColors = {
  customer: '#06B6D4',
  waiter: '#10B981',
  chef: '#F59E0B',
  admin: '#7C3AED',
  restaurant: '#3B82F6'
};

// Simple Login Component
const LoginScreen = ({ onLogin }: { onLogin: (role: UserRole) => void }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-xl">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <Store className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">RestaurantOS</h1>
              <p className="text-gray-600 mt-2">Select your role to continue</p>
            </div>
            
            <div className="space-y-3">
              <Button
                onClick={() => onLogin('customer')}
                className="w-full justify-start h-12"
                variant="outline"
                style={{ borderColor: roleColors.customer }}
              >
                <User className="h-5 w-5 mr-3" style={{ color: roleColors.customer }} />
                <div className="text-left">
                  <div className="font-medium">Customer</div>
                  <div className="text-xs text-gray-500">Browse menu & order</div>
                </div>
              </Button>
              
              <Button
                onClick={() => onLogin('waiter')}
                className="w-full justify-start h-12"
                variant="outline"
                style={{ borderColor: roleColors.waiter }}
              >
                <UserCheck className="h-5 w-5 mr-3" style={{ color: roleColors.waiter }} />
                <div className="text-left">
                  <div className="font-medium">Waiter</div>
                  <div className="text-xs text-gray-500">Manage tables & orders</div>
                </div>
              </Button>
              
              <Button
                onClick={() => onLogin('chef')}
                className="w-full justify-start h-12"
                variant="outline"
                style={{ borderColor: roleColors.chef }}
              >
                <ChefHat className="h-5 w-5 mr-3" style={{ color: roleColors.chef }} />
                <div className="text-left">
                  <div className="font-medium">Chef</div>
                  <div className="text-xs text-gray-500">Kitchen operations</div>
                </div>
              </Button>
              
              <Button
                onClick={() => onLogin('admin')}
                className="w-full justify-start h-12"
                variant="outline"
                style={{ borderColor: roleColors.admin }}
              >
                <Settings className="h-5 w-5 mr-3" style={{ color: roleColors.admin }} />
                <div className="text-left">
                  <div className="font-medium">Admin</div>
                  <div className="text-xs text-gray-500">System administration</div>
                </div>
              </Button>
              
              <Button
                onClick={() => onLogin('restaurant')}
                className="w-full justify-start h-12"
                variant="outline"
                style={{ borderColor: roleColors.restaurant }}
              >
                <Building2 className="h-5 w-5 mr-3" style={{ color: roleColors.restaurant }} />
                <div className="text-left">
                  <div className="font-medium">Restaurant Manager</div>
                  <div className="text-xs text-gray-500">Business operations</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

// Desktop Sidebar Component
const DesktopSidebar = ({ activeTab, onTabChange, role, isCollapsed, onToggleCollapse, onLogout }: {
  activeTab: string;
  onTabChange: (tab: string) => void;
  role: UserRole;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onLogout: () => void;
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const adminNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'menu', label: 'Menu', icon: MenuIcon },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'vendors', label: 'Vendors', icon: Building2 },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const restaurantNavItems = [
    { id: 'profile', label: 'Profile', icon: Building2 },
    { id: 'roles', label: 'Employees', icon: Users },
    { id: 'operations', label: 'Operations', icon: LayoutDashboard },
    { id: 'customers', label: 'Customers', icon: User },
    { id: 'marketing', label: 'Marketing', icon: Target },
    { id: 'pos', label: 'POS', icon: CreditCard }
  ];

  const navItems = role === 'admin' ? adminNavItems : restaurantNavItems;

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && !isCollapsed && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onToggleCollapse}
        />
      )}

      <motion.div 
        className={`bg-white border-r border-gray-200 h-screen flex flex-col z-50 ${
          isMobile ? 'fixed' : 'relative'
        }`}
        initial={false}
        animate={{ 
          width: isCollapsed ? (isMobile ? 0 : 72) : 280,
          x: isMobile && isCollapsed ? -280 : 0
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        style={{
          visibility: isMobile && isCollapsed ? 'hidden' : 'visible'
        }}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: roleColors[role] }}
            >
              <Store className="h-5 w-5 text-white" />
            </div>
            {!isCollapsed && (
              <div>
                <h1 className="font-semibold text-gray-900">RestaurantOS</h1>
                <p className="text-xs text-gray-500 capitalize">{role}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'text-white shadow-sm' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  style={{
                    backgroundColor: isActive ? roleColors[role] : 'transparent'
                  }}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {!isCollapsed && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100">
          <div className="space-y-2">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title={isCollapsed ? 'Sign Out' : undefined}
            >
              <LogOut className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && <span>Sign Out</span>}
            </button>
            
            <button
              onClick={onToggleCollapse}
              className="w-full flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              {isCollapsed ? (
                <PanelLeft className="h-5 w-5 flex-shrink-0" />
              ) : (
                <PanelLeftClose className="h-5 w-5 flex-shrink-0" />
              )}
              {!isCollapsed && <span>Collapse</span>}
            </button>
          </div>
          
          {!isCollapsed && (
            <div className="mt-4 text-xs text-gray-500 text-center">
              Press 'S' to toggle sidebar
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
};

// Main App Component
export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogin = (role: UserRole) => {
    const user: User = {
      id: '1',
      name: role === 'customer' ? 'Customer User' : 
            role === 'waiter' ? 'Waiter User' :
            role === 'chef' ? 'Chef User' :
            role === 'admin' ? 'Admin User' : 'Manager User',
      email: `${role}@example.com`,
      role
    };
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('');
    setIsCollapsed(false);
  };

  // Set default tab when user logs in
  useEffect(() => {
    if (currentUser) {
      switch (currentUser.role) {
        case 'customer':
          setActiveTab('home');
          break;
        case 'waiter':
          setActiveTab('dashboard');
          break;
        case 'chef':
          setActiveTab('queue');
          break;
        case 'admin':
          setActiveTab('dashboard');
          break;
        case 'restaurant':
          setActiveTab('profile');
          break;
        default:
          setActiveTab('home');
      }
    }
  }, [currentUser]);

  // Keyboard shortcuts and responsive behavior
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 'S' key toggles sidebar collapse for desktop roles
      if (e.key.toLowerCase() === 's' && (currentUser?.role === 'admin' || currentUser?.role === 'restaurant')) {
        e.preventDefault();
        setIsCollapsed(prev => !prev);
      }
    };

    const handleResize = () => {
      // Auto-collapse sidebar on tablet/mobile for desktop roles
      if (currentUser?.role === 'admin' || currentUser?.role === 'restaurant') {
        if (window.innerWidth < 1200 && window.innerWidth >= 768) {
          setIsCollapsed(true);
        } else if (window.innerWidth >= 1200) {
          // Restore expanded state on desktop if not manually collapsed
          const manuallyCollapsed = localStorage.getItem('sidebar-collapsed') === 'true';
          if (!manuallyCollapsed) {
            setIsCollapsed(false);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    
    // Initial resize check
    handleResize();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [currentUser]);

  // Persist sidebar state
  useEffect(() => {
    if (currentUser?.role === 'admin' || currentUser?.role === 'restaurant') {
      localStorage.setItem('sidebar-collapsed', isCollapsed.toString());
    }
  }, [isCollapsed, currentUser]);

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const isDesktopRole = currentUser.role === 'admin' || currentUser.role === 'restaurant';
  const isMobileRole = ['customer', 'waiter', 'chef'].includes(currentUser.role);

  const renderContent = () => {
    // Mobile roles use their own complete interfaces
    if (currentUser.role === 'customer') {
      return <CustomerInterface onLogout={handleLogout} />;
    }
    
    if (currentUser.role === 'waiter') {
      return <WaiterInterface onLogout={handleLogout} />;
    }
    
    if (currentUser.role === 'chef') {
      return <ChefInterface onLogout={handleLogout} />;
    }

    // Desktop roles use tab-based navigation
    if (currentUser.role === 'admin') {
      switch (activeTab) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'users':
          return <AdminUsers />;
        case 'menu':
          return <AdminMenu />;
        case 'inventory':
          return <AdminInventory />;
        case 'vendors':
          return <AdminVendors />;
        case 'reports':
          return <AdminReports />;
        case 'settings':
          return <AdminSettings />;
        default:
          return <AdminDashboard />;
      }
    }

    if (currentUser.role === 'restaurant') {
      switch (activeTab) {
        case 'profile':
          return <RestaurantProfile />;
        case 'roles':
          return <RestaurantEmployees />;
        case 'operations':
          return <RestaurantOperations />;
        case 'customers':
          return <RestaurantCustomers />;
        case 'marketing':
          return <RestaurantMarketing />;
        case 'pos':
          return <RestaurantPOS />;
        default:
          return <RestaurantProfile />;
      }
    }

    // Fallback
    return (
      <div className="p-6 text-center">
        <h2>{currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)} Interface</h2>
        <p className="text-gray-600 mb-4">Active tab: {activeTab}</p>
        <Button variant="outline" onClick={handleLogout}>
          Sign Out
        </Button>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Desktop Sidebar */}
      {isDesktopRole && (
        <DesktopSidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          role={currentUser.role}
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
          onLogout={handleLogout}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Desktop Top Bar */}
        {isDesktopRole && (
          <>
            {/* Mobile Header with Hamburger */}
            <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsCollapsed(!isCollapsed)}
              >
                <MenuIcon className="h-5 w-5" />
              </Button>
              <h1 className="font-semibold" style={{ color: roleColors[currentUser.role] }}>
                RestaurantOS
              </h1>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>AD</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>My Account</DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout}>Sign Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </>
        )}

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}