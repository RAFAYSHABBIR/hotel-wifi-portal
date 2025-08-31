import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserIcon, LogOutIcon, WifiIcon, InfoIcon, CalendarIcon, BellIcon, SettingsIcon, HeartIcon, CreditCardIcon, XIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
// Modal component for notifications
const NotificationsModal = ({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  if (!isOpen) return null;
  const notifications = [{
    id: 1,
    title: 'Welcome to Luxury Hotel',
    message: 'Thank you for choosing to stay with us.',
    time: '2 days ago',
    isRead: true
  }, {
    id: 2,
    title: 'Room Service Completed',
    message: 'Your room has been cleaned and serviced.',
    time: 'Yesterday',
    isRead: true
  }, {
    id: 3,
    title: 'Dinner Reservation',
    message: 'Your table is reserved for 8:00 PM at our restaurant.',
    time: '5 hours ago',
    isRead: false
  }, {
    id: 4,
    title: 'Special Event Tonight',
    message: "Don't miss our wine tasting event in the lobby at 7 PM.",
    time: 'Just now',
    isRead: false
  }];
  return <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-xl w-full max-w-md max-h-[80vh] flex flex-col">
        <div className="p-4 border-b border-color flex justify-between items-center">
          <h2 className="text-lg font-semibold text-text">Notifications</h2>
          <button onClick={onClose} className="text-text-secondary hover:text-text">
            <XIcon size={20} />
          </button>
        </div>
        <div className="overflow-auto flex-1">
          {notifications.length > 0 ? <div className="divide-y divide-color">
              {notifications.map(notification => <div key={notification.id} className={`p-4 ${!notification.isRead ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}>
                  <div className="flex justify-between">
                    <h3 className="font-medium text-text">
                      {notification.title}
                    </h3>
                    <span className="text-xs text-text-secondary">
                      {notification.time}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1">
                    {notification.message}
                  </p>
                  {!notification.isRead && <div className="mt-2 flex justify-end">
                      <span className="text-xs bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full">
                        New
                      </span>
                    </div>}
                </div>)}
            </div> : <div className="p-8 text-center text-text-secondary">
              <p>No notifications yet</p>
            </div>}
        </div>
        <div className="p-4 border-t border-color">
          <button className="w-full py-2 text-blue-600 dark:text-blue-400 font-medium text-sm">
            Mark all as read
          </button>
        </div>
      </div>
    </div>;
};
export default function ProfilePage() {
  const {
    guestInfo,
    logout
  } = useAuth();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const handleLogout = () => {
    logout();
    navigate('/auth');
  };
  if (!guestInfo) {
    return <div className="page-container">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          Guest information not available. Please authenticate.
        </div>
        <button onClick={() => navigate('/auth')} className="mt-4 luxury-button text-white">
          Go to Authentication
        </button>
      </div>;
  }
  // Define menu items with their actions
  const menuItems = [{
    icon: <BellIcon size={20} />,
    label: 'Notifications',
    color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400',
    action: () => setShowNotifications(true)
  }, {
    icon: <HeartIcon size={20} />,
    label: 'Saved Items',
    color: 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400',
    action: () => navigate('/saved-items')
  }, {
    icon: <CreditCardIcon size={20} />,
    label: 'Payment Methods',
    color: 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400',
    action: () => navigate('/payment-methods')
  }, {
    icon: <SettingsIcon size={20} />,
    label: 'Settings',
    color: 'text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400',
    action: () => navigate('/settings')
  }];
  return <div className="page-container">
      <div className="relative mb-12 pt-10">
        <div className="absolute inset-0 h-40 bg-blue-gradient rounded-b-3xl"></div>
        <div className="relative z-10 bg-card rounded-xl shadow-xl p-5 mx-2">
          <div className="flex items-center">
            <div className="w-16 h-16 rounded-full bg-blue-gradient flex items-center justify-center text-white text-2xl font-semibold mr-4">
              {guestInfo.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-text">
                {guestInfo.name}
              </h2>
              <p className="text-text-secondary">Guest</p>
            </div>
          </div>
          <div className="mt-5 pt-5 border-t border-color grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-sm text-text-secondary">Room</p>
              <p className="text-lg font-semibold text-text">
                {guestInfo.roomNumber}
              </p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Checkout</p>
              <p className="text-lg font-semibold text-text">
                {new Date(guestInfo.checkoutDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="luxury-card overflow-hidden mb-5">
        <div className="p-4 border-b border-color">
          <h2 className="font-medium text-text">Account</h2>
        </div>
        <div className="divide-y divide-color">
          {menuItems.map(item => <button key={item.label} onClick={item.action} className="w-full p-4 flex items-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center mr-4`}>
                {item.icon}
              </div>
              <span className="font-medium text-text">{item.label}</span>
            </button>)}
        </div>
      </div>
      <div className="luxury-card overflow-hidden mb-5">
        <div className="p-4 border-b border-color">
          <h2 className="font-medium text-text">Hotel Information</h2>
        </div>
        <div className="divide-y divide-color">
          <div className="p-4 flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-4">
              <WifiIcon size={20} />
            </div>
            <div>
              <p className="font-medium text-text">Wi-Fi</p>
              <p className="text-sm text-text-secondary">
                Connected to Hotel Guest Network
              </p>
            </div>
          </div>
          <div className="p-4 flex items-center">
            <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center mr-4">
              <InfoIcon size={20} />
            </div>
            <div>
              <p className="font-medium text-text">Assistance</p>
              <p className="text-sm text-text-secondary">
                Dial 0 from your room phone
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="luxury-card overflow-hidden">
        <button onClick={handleLogout} className="w-full p-4 text-left flex items-center text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
          <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mr-4">
            <LogOutIcon size={20} className="text-red-600 dark:text-red-400" />
          </div>
          <span className="font-medium">Logout</span>
        </button>
      </div>
      {/* Notifications Modal */}
      <NotificationsModal isOpen={showNotifications} onClose={() => setShowNotifications(false)} />
    </div>;
}