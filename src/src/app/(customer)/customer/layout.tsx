'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth/authContext';
import { useRouter } from 'next/navigation';
import BottomNav from '@/components/nav/BottomNav';
import { WifiOff, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('home');
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'customer')) {
      router.push('/');
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    
    // Navigate based on tab
    switch (tab) {
      case 'home':
        router.push('/customer');
        break;
      case 'menu':
        router.push('/customer/menu');
        break;
      case 'cart':
        router.push('/customer/cart');
        break;
      case 'reserve':
        router.push('/customer/reserve');
        break;
      case 'orders':
        router.push('/customer/orders');
        break;
      case 'profile':
        router.push('/customer/profile');
        break;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'customer') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Offline Banner */}
      {isOffline && (
        <div className="bg-gray-500 text-white px-4 py-2 flex items-center gap-2">
          <WifiOff className="h-4 w-4" />
          <span className="text-sm">You're offline. Some features may not work.</span>
          <Button size="sm" variant="outline" className="ml-auto text-white border-white">
            <RefreshCw className="h-3 w-3 mr-1" />
            Retry
          </Button>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 pb-16 lg:pb-0">
        {children}
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
        role="customer" 
      />
    </div>
  );
}