'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { Star, Plus } from 'lucide-react';
import { Product } from '@/types';
import { formatCurrency } from '@/lib/utils/currency';

interface RecommendationRailProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export default function RecommendationRail({ products, onAddToCart, onProductClick }: RecommendationRailProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold px-4">Recommended for You</h2>
      <div className="flex gap-4 px-4 overflow-x-auto pb-2">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex-shrink-0"
          >
            <Card className="w-56 cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="relative" onClick={() => onProductClick(product)}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-36 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-2 left-2 flex gap-1">
                    {product.tags.includes('popular') && (
                      <Badge className="bg-red-500 text-white text-xs">Popular</Badge>
                    )}
                    {product.tags.includes('vegetarian') && (
                      <Badge className="bg-green-500 text-white text-xs">Vegetarian</Badge>
                    )}
                  </div>
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium">{product.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-blue-600">
                      {formatCurrency(product.price)}
                    </span>
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}