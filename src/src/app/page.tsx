'use client';

import { useEffect } from 'react';
import { useAuth } from '@/lib/auth/authContext';
import { ROLE_ROUTES } from '@/lib/utils/constants';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserRole } from '@/types';

export default function HomePage() {
  const { user, login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push(ROLE_ROUTES[user.role]);
    }
  }, [user, router]);

  const handleRoleLogin = async (role: UserRole) => {
    const success = await login('demo@example.com', 'password', role);
    if (success) {
      router.push(ROLE_ROUTES[role]);
    }
  };

  if (user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
          <p>Taking you to your {user.role} dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">RestaurantOS</h1>
          <p className="text-xl text-gray-600">Comprehensive Restaurant Management System</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleRoleLogin('customer')}>
            <CardHeader>
              <CardTitle className="text-blue-600">Customer Portal</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Browse menu, place orders, make reservations</p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Enter as Customer
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleRoleLogin('waiter')}>
            <CardHeader>
              <CardTitle className="text-green-600">Waiter Portal</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Manage tables, take orders, track service</p>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                Enter as Waiter
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleRoleLogin('chef')}>
            <CardHeader>
              <CardTitle className="text-yellow-600">Chef Portal</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Kitchen queue, order management, inventory alerts</p>
              <Button className="w-full bg-yellow-600 hover:bg-yellow-700">
                Enter as Chef
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleRoleLogin('admin')}>
            <CardHeader>
              <CardTitle className="text-purple-600">Admin Portal</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">System management, reports, user administration</p>
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                Enter as Admin
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleRoleLogin('restaurant')}>
            <CardHeader>
              <CardTitle className="text-sky-600">Restaurant Manager</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Business operations, staff management, analytics</p>
              <Button className="w-full bg-sky-600 hover:bg-sky-700">
                Enter as Manager
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Demo environment - Click any role to explore the system</p>
        </div>
      </div>
    </div>
  );
}