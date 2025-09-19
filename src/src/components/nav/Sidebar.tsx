'use client';

import { UserRole } from '@/types';
import { ROLE_COLORS } from '@/lib/utils/constants';
import {
  LayoutDashboard,
  Users,
  Menu as MenuIcon,
  Package,
  Building2,
  BarChart3,
  Settings,
  UserCheck,
  TrendingUp,
  Target,
  CreditCard
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  role: UserRole;
}

export default function Sidebar({ activeTab, onTabChange, role }: SidebarProps) {
  const getNavItems = () => {
    switch (role) {
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'users', label: 'Users', icon: Users },
          { id: 'menu', label: 'Menu', icon: MenuIcon },
          { id: 'inventory', label: 'Inventory', icon: Package },
          { id: 'vendors', label: 'Vendors', icon: Building2 },
          { id: 'reports', label: 'Reports', icon: BarChart3 },
          { id: 'settings', label: 'Settings', icon: Settings }
        ];
      case 'restaurant':
        return [
          { id: 'profile', label: 'Profile', icon: Building2 },
          { id: 'roles', label: 'Roles', icon: UserCheck },
          { id: 'operations', label: 'Operations', icon: TrendingUp },
          { id: 'customers', label: 'Customers', icon: Users },
          { id: 'marketing', label: 'Marketing', icon: Target },
          { id: 'pos', label: 'POS', icon: CreditCard }
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();
  const accentColor = ROLE_COLORS[role];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold" style={{ color: accentColor }}>
          RestaurantOS
        </h2>
        <p className="text-sm text-gray-500 capitalize">{role} Portal</p>
      </div>
      
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                  isActive 
                    ? 'text-white' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
                style={{
                  backgroundColor: isActive ? accentColor : 'transparent'
                }}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}