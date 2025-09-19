'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/features/customer/hooks/useCart';
import CartList from '@/features/customer/components/CartList';
import { formatCurrency } from '@/lib/utils/currency';
import { toast } from 'sonner@2.0.3';
import { ArrowLeft, ShoppingBag, Percent, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const router = useRouter();
  const { cart, updateQuantity, removeFromCart, getCartTotal, getItemCount, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{code: string; discount: number} | null>(null);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  const subtotal = getCartTotal();
  const discount = appliedPromo ? (subtotal * appliedPromo.discount / 100) : 0;
  const tax = (subtotal - discount) * 0.08875; // 8.875% tax
  const total = subtotal - discount + tax;

  const handleUpdateNotes = (productId: string, notes: string) => {
    // This would typically update the cart item notes
    toast.success('Notes updated');
  };

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      toast.error('Please enter a promo code');
      return;
    }

    setIsApplyingPromo(true);
    try {
      // Mock promo code validation - in real app, this would call your API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (promoCode.toLowerCase() === 'save10') {
        setAppliedPromo({ code: promoCode, discount: 10 });
        toast.success('Promo code applied! 10% discount');
        setPromoCode('');
      } else {
        toast.error('Invalid promo code');
      }
    } catch (error) {
      toast.error('Failed to apply promo code');
    } finally {
      setIsApplyingPromo(false);
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    toast.success('Promo code removed');
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    router.push('/customer/checkout');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b border-gray-200 px-4 py-4"
      >
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="p-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold">Cart</h1>
            <p className="text-sm text-gray-600">{getItemCount()} items</p>
          </div>
          {cart.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearCart}
              className="text-red-600 border-red-200 hover:bg-red-50"
            >
              Clear All
            </Button>
          )}
        </div>
      </motion.div>

      <div className="flex flex-col min-h-[calc(100vh-80px)]">
        <div className="flex-1 p-4">
          {/* Cart Items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <CartList
              items={cart}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeFromCart}
              onUpdateNotes={handleUpdateNotes}
            />
          </motion.div>

          {cart.length > 0 && (
            <>
              {/* Promo Code Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6"
              >
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-3 flex items-center gap-2">
                      <Percent className="h-4 w-4" />
                      Promo Code
                    </h3>
                    
                    {appliedPromo ? (
                      <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-500 text-white">{appliedPromo.code}</Badge>
                          <span className="text-sm text-green-700">
                            {appliedPromo.discount}% discount applied
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleRemovePromo}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          Remove
                        </Button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter promo code"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="flex-1"
                        />
                        <Button
                          onClick={handleApplyPromo}
                          disabled={isApplyingPromo}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          {isApplyingPromo ? 'Applying...' : 'Apply'}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6"
              >
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-4">Order Summary</h3>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal</span>
                        <span>{formatCurrency(subtotal)}</span>
                      </div>
                      
                      {appliedPromo && (
                        <div className="flex justify-between text-green-600">
                          <span>Discount ({appliedPromo.discount}%)</span>
                          <span>-{formatCurrency(discount)}</span>
                        </div>
                      )}
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tax</span>
                        <span>{formatCurrency(tax)}</span>
                      </div>
                      
                      <div className="border-t border-gray-200 pt-3">
                        <div className="flex justify-between">
                          <span className="font-semibold text-lg">Total</span>
                          <span className="font-semibold text-lg text-blue-600">
                            {formatCurrency(total)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </>
          )}
        </div>

        {/* Fixed Checkout Button */}
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white border-t border-gray-200 p-4"
          >
            <Button
              onClick={handleCheckout}
              className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg"
              size="lg"
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              Proceed to Checkout • {formatCurrency(total)}
            </Button>
          </motion.div>
        )}

        {/* Empty Cart CTA */}
        {cart.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border-t border-gray-200 p-4"
          >
            <Button
              onClick={() => router.push('/customer/menu')}
              className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg"
              size="lg"
            >
              <Plus className="h-5 w-5 mr-2" />
              Browse Menu
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}