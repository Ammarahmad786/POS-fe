'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth/authContext';
import { useCart } from '@/features/customer/hooks/useCart';
import PromoCarousel from '@/features/customer/components/PromoCarousel';
import QuickActions from '@/features/customer/components/QuickActions';
import RecommendationRail from '@/features/customer/components/RecommendationRail';
import { customerApi } from '@/lib/api/customer';
import { Product } from '@/types';
import { toast } from 'sonner@2.0.3';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MapPin, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function CustomerHomePage() {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const products = await customerApi.getRecommendations();
        setRecommendations(products);
      } catch (error) {
        console.error('Failed to load recommendations:', error);
        toast.error('Failed to load recommendations');
      } finally {
        setIsLoading(false);
      }
    };

    loadRecommendations();
  }, []);

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'order':
        // Navigate to menu or show quick order modal
        break;
      case 'reserve':
        // Navigate to reservation page
        break;
      case 'track':
        // Navigate to order tracking
        break;
      case 'rewards':
        // Show rewards/loyalty modal
        break;
      case 'nearby':
        // Show nearby locations
        break;
      case 'favorites':
        // Show favorite items
        break;
    }
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const handleProductClick = (product: Product) => {
    // Navigate to product detail or show modal
    console.log('Product clicked:', product);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading your recommendations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b border-gray-200 px-4 py-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="font-semibold">Welcome back, {user?.name?.split(' ')[0] || 'Guest'}!</h1>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <MapPin className="h-3 w-3" />
                <span>Downtown Location</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">Gold</span>
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="space-y-6 py-6">
        {/* Promotions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <PromoCarousel />
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <QuickActions onActionClick={handleQuickAction} />
        </motion.div>

        {/* Current Order Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="px-4"
        >
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-green-800">Order in Progress</h3>
                  <p className="text-sm text-green-600">Estimated: 12 minutes</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-800">Order #ORD001</p>
                  <p className="text-xs text-green-600">Table 5</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <RecommendationRail 
            products={recommendations}
            onAddToCart={handleAddToCart}
            onProductClick={handleProductClick}
          />
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="px-4"
        >
          <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium mb-1">Last Friday's Order</h3>
                  <p className="text-sm text-gray-600 mb-2">Margherita Pizza, Caesar Salad</p>
                  <p className="text-lg font-semibold text-blue-600">$29.98</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Dec 15, 2023</p>
                  <div className="mt-2">
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      Reorder
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}