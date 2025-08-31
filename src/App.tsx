import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppShell } from './components/AppShell';
import { AuthProvider } from './context/AuthContext';
import { RealtimeProvider } from './context/RealtimeContext';
// Pages
import HomePage from './pages/Home';
import AuthPage from './pages/Auth';
import MenuPage from './pages/Menu';
import CategoryPage from './pages/Category';
import CheckoutPage from './pages/Checkout';
import HousekeepingPage from './pages/Housekeeping';
import LaundryPage from './pages/Laundry';
import ComplaintsPage from './pages/Complaints';
import TransportPage from './pages/Transport';
import OrdersPage from './pages/Orders';
import OrderDetailsPage from './pages/OrderDetails';
import RequestsPage from './pages/Requests';
import ProfilePage from './pages/Profile';
import OfflinePage from './pages/Offline';
// New profile-related pages
import SavedItemsPage from './pages/SavedItems';
import PaymentMethodsPage from './pages/PaymentMethods';
import SettingsPage from './pages/Settings';
export function App() {
  return <AuthProvider>
      <RealtimeProvider>
        <Router>
          <AppShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/menu/:categoryId" element={<CategoryPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/housekeeping" element={<HousekeepingPage />} />
              <Route path="/laundry" element={<LaundryPage />} />
              <Route path="/complaints" element={<ComplaintsPage />} />
              <Route path="/transport" element={<TransportPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/orders/:id" element={<OrderDetailsPage />} />
              <Route path="/requests" element={<RequestsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/offline" element={<OfflinePage />} />
              {/* New routes */}
              <Route path="/saved-items" element={<SavedItemsPage />} />
              <Route path="/payment-methods" element={<PaymentMethodsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </AppShell>
          <Toaster position="top-center" />
        </Router>
      </RealtimeProvider>
    </AuthProvider>;
}