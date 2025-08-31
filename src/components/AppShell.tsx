import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { HomeIcon, UtensilsIcon, ShoppingBagIcon, UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ThemeToggle } from './ThemeToggle';
type AppShellProps = {
  children: ReactNode;
};
export function AppShell({
  children
}: AppShellProps) {
  const location = useLocation();
  const {
    isAuthenticated
  } = useAuth();
  // Don't show navigation on auth page
  if (location.pathname === '/auth') {
    return <div className="min-h-screen bg-background">{children}</div>;
  }
  // Show a login prompt if not authenticated
  if (!isAuthenticated && location.pathname !== '/offline') {
    return <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
        <div className="w-full max-w-md p-8 luxury-card text-center animate-fade-in">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-gradient flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"></path>
                <path d="M16.5 9.4 7.55 4.24"></path>
                <polyline points="3.29 7 12 12 20.71 7"></polyline>
                <line x1="12" y1="22" x2="12" y2="12"></line>
                <circle cx="18.5" cy="15.5" r="2.5"></circle>
                <path d="M20.27 17.27 22 19"></path>
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-semibold mb-2">Hotel Guest Portal</h1>
          <p className="mb-8 text-text-secondary">
            Please scan your room QR code to access exclusive guest services
          </p>
          <Link to="/auth" className="block w-full luxury-button text-white">
            Authenticate
          </Link>
          <div className="mt-6 flex justify-center">
            <ThemeToggle />
          </div>
        </div>
      </div>;
  }
  const navItems = [{
    icon: <HomeIcon size={20} />,
    label: 'Home',
    path: '/'
  }, {
    icon: <UtensilsIcon size={20} />,
    label: 'Food',
    path: '/menu'
  }, {
    icon: <ShoppingBagIcon size={20} />,
    label: 'Orders',
    path: '/orders'
  }, {
    icon: <UserIcon size={20} />,
    label: 'Profile',
    path: '/profile'
  }];
  return <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="glass-effect border-b p-4 flex items-center justify-between sticky top-0 z-10">
        <h1 className="text-xl font-semibold text-text">
          <span className="text-blue-500">Hotel</span> Guest Portal
        </h1>
        <div className="flex items-center">
          <div className="px-3 py-1 bg-blue-50 dark:bg-blue-900 rounded-full text-sm font-medium text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800 mr-3">
            Room 304
          </div>
          <ThemeToggle />
        </div>
      </header>
      {/* Main content */}
      <main className="flex-1 overflow-auto pb-16">{children}</main>
      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t flex justify-around items-center h-16 z-10">
        {navItems.map(item => <Link key={item.path} to={item.path} className={`flex flex-col items-center justify-center h-full w-full transition-colors duration-200 ${location.pathname === item.path ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            {item.icon}
            <span className="text-xs mt-1 font-medium">{item.label}</span>
          </Link>)}
      </nav>
    </div>;
}