import { AuthProvider } from '@/lib/auth/authContext';
import '@/styles/globals.css';
import { Toaster } from 'sonner@2.0.3';

export const metadata = {
  title: 'RestaurantOS',
  description: 'Comprehensive restaurant management system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}