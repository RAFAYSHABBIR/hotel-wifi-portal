import React, { useEffect, useState, createContext, useContext } from 'react';
import { useAuth } from './AuthContext';
interface RealtimeContextType {
  connected: boolean;
  lastMessage: any | null;
}
const RealtimeContext = createContext<RealtimeContextType>({
  connected: false,
  lastMessage: null
});
export function useRealtime() {
  return useContext(RealtimeContext);
}
interface RealtimeProviderProps {
  children: ReactNode;
}
export function RealtimeProvider({
  children
}: RealtimeProviderProps) {
  const [connected, setConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<any | null>(null);
  const {
    isAuthenticated,
    guestInfo
  } = useAuth();
  // Set up WebSocket connection when authenticated
  useEffect(() => {
    if (!isAuthenticated || !guestInfo) {
      setConnected(false);
      return;
    }
    // In a real app, this would connect to a real WebSocket server
    // For now, we'll simulate connection and messages
    console.log('Setting up WebSocket connection...');
    setConnected(true);
    // Simulate receiving a message every 30 seconds
    const interval = setInterval(() => {
      const mockMessages = [{
        type: 'order.updated',
        id: 123,
        status: 'IN_PREP',
        eta: '2023-09-14T16:30:00Z'
      }, {
        type: 'housekeeping.updated',
        id: 456,
        status: 'ASSIGNED',
        eta: '2023-09-14T14:15:00Z'
      }, {
        type: 'laundry.updated',
        id: 789,
        status: 'READY',
        eta: null
      }];
      const randomIndex = Math.floor(Math.random() * mockMessages.length);
      const message = mockMessages[randomIndex];
      setLastMessage(message);
      console.log('Received message:', message);
    }, 30000);
    return () => {
      clearInterval(interval);
      console.log('Cleaning up WebSocket connection...');
    };
  }, [isAuthenticated, guestInfo]);
  return <RealtimeContext.Provider value={{
    connected,
    lastMessage
  }}>
      {children}
    </RealtimeContext.Provider>;
}