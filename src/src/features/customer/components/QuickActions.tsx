'use client';

import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'motion/react';
import { ShoppingCart, Calendar, Clock, Gift, MapPin, Star } from 'lucide-react';

interface QuickActionsProps {
  onActionClick: (action: string) => void;
}

export default function QuickActions({ onActionClick }: QuickActionsProps) {
  const actions = [
    {
      id: 'order',
      label: 'Quick Order',
      icon: ShoppingCart,
      color: 'bg-blue-50 text-blue-600',
      description: 'Previous order'
    },
    {
      id: 'reserve',
      label: 'Reserve Table',
      icon: Calendar,
      color: 'bg-green-50 text-green-600',
      description: 'Book now'
    },
    {
      id: 'track',
      label: 'Track Order',
      icon: Clock,
      color: 'bg-orange-50 text-orange-600',
      description: 'Live updates'
    },
    {
      id: 'rewards',
      label: 'Rewards',
      icon: Gift,
      color: 'bg-purple-50 text-purple-600',
      description: '1,250 points'
    },
    {
      id: 'nearby',
      label: 'Nearby',
      icon: MapPin,
      color: 'bg-pink-50 text-pink-600',
      description: 'Find locations'
    },
    {
      id: 'favorites',
      label: 'Favorites',
      icon: Star,
      color: 'bg-yellow-50 text-yellow-600',
      description: 'Saved items'
    }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold px-4">Quick Actions</h2>
      <div className="grid grid-cols-3 gap-3 px-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.div
              key={action.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                className="cursor-pointer hover:shadow-md transition-all active:scale-95"
                onClick={() => onActionClick(action.id)}
              >
                <CardContent className="p-3 text-center">
                  <div className={`w-12 h-12 rounded-full ${action.color} flex items-center justify-center mx-auto mb-2`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-medium mb-1">{action.label}</p>
                  <p className="text-xs text-gray-500">{action.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}