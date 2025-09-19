'use client';

import { motion } from 'motion/react';
import { UserRole } from '@/types';
import { ROLE_COLORS } from '@/lib/utils/constants';
import {
  Home,
  Menu as MenuIcon,
  ShoppingCart,
  Calendar,
  MapPin,
  User,
  LayoutDashboard,
  TableProperties,
  ClipboardList,
  DollarSign,
  ChefHat,
  Bell
} from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  role: UserRole;
}

export default function BottomNav({ activeTab, onTabChange, role }: BottomNavProps) {
  const getNavItems = () => {
    switch (role) {
      case 'customer':
        return [
          { id: 'home', label: 'Home', icon: Home },
          { id: 'menu', label: 'Menu', icon: MenuIcon },
          { id: 'cart', label: 'Cart', icon: ShoppingCart },
          { id: 'reserve', label: 'Reserve', icon: Calendar },
          { id: 'orders', label: 'Orders', icon: MapPin },
          { id: 'profile', label: 'Profile', icon: User }
        ];
      case 'waiter':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'tables', label: 'Tables', icon: TableProperties },
          { id: 'order', label: 'Order', icon: ClipboardList },
          { id: 'tips', label: 'Tips', icon: DollarSign }
        ];
      case 'chef':
        return [
          { id: 'kitchen', label: 'Kitchen', icon: ChefHat },
          { id: 'order-detail', label: 'Orders', icon: ClipboardList },
          { id: 'alerts', label: 'Alerts', icon: Bell }
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();
  const accentColor = ROLE_COLORS[role];

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 lg:relative lg:border-0 lg:bg-transparent lg:backdrop-blur-none"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom, 0px)'
      }}
    >
      <div className="flex justify-around px-2 py-3 lg:justify-center lg:gap-4 lg:px-0 lg:py-0">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all min-h-[48px] min-w-[48px] ${
                isActive 
                  ? 'text-white shadow-md' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
              style={{
                backgroundColor: isActive ? accentColor : 'transparent'
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[clamp(10px,2.5vw,12px)] leading-none">{item.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}