import React, { useEffect, useState, createContext, useContext } from 'react';
interface AuthContextType {
  isAuthenticated: boolean;
  guestInfo: GuestInfo | null;
  login: (qrData: string) => Promise<boolean>;
  logout: () => void;
}
interface GuestInfo {
  id: string;
  name: string;
  roomNumber: string;
  checkoutDate: string;
}
const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  guestInfo: null,
  login: async () => false,
  logout: () => {}
});
export function useAuth() {
  return useContext(AuthContext);
}
interface AuthProviderProps {
  children: ReactNode;
}
export function AuthProvider({
  children
}: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [guestInfo, setGuestInfo] = useState<GuestInfo | null>(null);
  // Check for existing auth on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem('hotel_auth');
    const storedGuest = localStorage.getItem('hotel_guest_info');
    if (storedAuth === 'true' && storedGuest) {
      setIsAuthenticated(true);
      setGuestInfo(JSON.parse(storedGuest));
    }
  }, []);
  const login = async (qrData: string): Promise<boolean> => {
    // In a real app, this would validate the QR data with the backend
    // For now, we'll simulate a successful login with mock data
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Mock guest info
      const mockGuestInfo: GuestInfo = {
        id: '12345',
        name: 'John Smith',
        roomNumber: '304',
        checkoutDate: '2023-09-15T12:00:00Z'
      };
      setIsAuthenticated(true);
      setGuestInfo(mockGuestInfo);
      // Store auth state
      localStorage.setItem('hotel_auth', 'true');
      localStorage.setItem('hotel_guest_info', JSON.stringify(mockGuestInfo));
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };
  const logout = () => {
    setIsAuthenticated(false);
    setGuestInfo(null);
    localStorage.removeItem('hotel_auth');
    localStorage.removeItem('hotel_guest_info');
  };
  return <AuthContext.Provider value={{
    isAuthenticated,
    guestInfo,
    login,
    logout
  }}>
      {children}
    </AuthContext.Provider>;
}