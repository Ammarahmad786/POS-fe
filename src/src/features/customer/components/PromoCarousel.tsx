'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'motion/react';
import { Star, Clock, Percent } from 'lucide-react';

export default function PromoCarousel() {
  const promos = [
    {
      id: 1,
      title: 'Happy Hour Special',
      description: '50% off appetizers',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=200&fit=crop',
      badge: '50% OFF',
      icon: Percent,
      color: 'bg-red-500'
    },
    {
      id: 2,
      title: 'Chef\'s Special',
      description: 'Today\'s featured dish',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=200&fit=crop',
      badge: 'LIMITED',
      icon: Star,
      color: 'bg-yellow-500'
    },
    {
      id: 3,
      title: 'Fast Service',
      description: 'Ready in 15 minutes',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=200&fit=crop',
      badge: 'QUICK',
      icon: Clock,
      color: 'bg-green-500'
    }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold px-4">Today's Specials</h2>
      <div className="flex gap-4 px-4 overflow-x-auto pb-2">
        {promos.map((promo, index) => {
          const Icon = promo.icon;
          return (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0"
            >
              <Card className="w-64 cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="w-full h-32 object-cover rounded-t-lg"
                    />
                    <Badge className={`absolute top-2 right-2 ${promo.color} text-white`}>
                      <Icon className="h-3 w-3 mr-1" />
                      {promo.badge}
                    </Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium mb-1">{promo.title}</h3>
                    <p className="text-sm text-gray-600">{promo.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}