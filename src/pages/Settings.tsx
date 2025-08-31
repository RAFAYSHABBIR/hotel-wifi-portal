import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, BellIcon, GlobeIcon, LockIcon, MoonIcon, SunIcon, UserIcon, WifiIcon } from 'lucide-react';
import { toast } from 'sonner';
import { ThemeToggle } from '../components/ThemeToggle';
export default function SettingsPage() {
  const navigate = useNavigate();
  // Settings state
  const [settings, setSettings] = useState({
    notifications: {
      promotions: true,
      serviceUpdates: true,
      roomAlerts: true
    },
    privacy: {
      shareData: false,
      locationServices: true
    },
    language: 'english'
  });
  const languages = [{
    value: 'english',
    label: 'English'
  }, {
    value: 'spanish',
    label: 'Español'
  }, {
    value: 'french',
    label: 'Français'
  }, {
    value: 'german',
    label: 'Deutsch'
  }, {
    value: 'chinese',
    label: '中文'
  }, {
    value: 'japanese',
    label: '日本語'
  }];
  const handleToggle = (category: string, setting: string) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: !(prev[category as keyof typeof prev] as any)[setting]
      }
    }));
    toast.success('Setting updated');
  };
  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSettings(prev => ({
      ...prev,
      language: e.target.value
    }));
    toast.success(`Language changed to ${languages.find(l => l.value === e.target.value)?.label}`);
  };
  return <div className="page-container">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate('/profile')} className="mr-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
          <ArrowLeftIcon size={20} />
        </button>
        <h1 className="page-title mb-0">Settings</h1>
      </div>
      <div className="luxury-card overflow-hidden mb-5">
        <div className="p-4 border-b border-color">
          <h2 className="font-medium text-text">Appearance</h2>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mr-4">
                <MoonIcon size={20} />
              </div>
              <span className="text-text">Dark Mode</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>
      <div className="luxury-card overflow-hidden mb-5">
        <div className="p-4 border-b border-color">
          <h2 className="font-medium text-text">Notifications</h2>
        </div>
        <div className="divide-y divide-color">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center mr-4">
                <BellIcon size={20} />
              </div>
              <div>
                <p className="text-text">Promotions & Offers</p>
                <p className="text-xs text-text-secondary">
                  Special deals and discounts
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.notifications.promotions} onChange={() => handleToggle('notifications', 'promotions')} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-4">
                <WifiIcon size={20} />
              </div>
              <div>
                <p className="text-text">Service Updates</p>
                <p className="text-xs text-text-secondary">
                  Status of your requests
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.notifications.serviceUpdates} onChange={() => handleToggle('notifications', 'serviceUpdates')} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center mr-4">
                <UserIcon size={20} />
              </div>
              <div>
                <p className="text-text">Room Alerts</p>
                <p className="text-xs text-text-secondary">
                  Housekeeping and maintenance
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.notifications.roomAlerts} onChange={() => handleToggle('notifications', 'roomAlerts')} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
      <div className="luxury-card overflow-hidden mb-5">
        <div className="p-4 border-b border-color">
          <h2 className="font-medium text-text">Privacy</h2>
        </div>
        <div className="divide-y divide-color">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center mr-4">
                <LockIcon size={20} />
              </div>
              <div>
                <p className="text-text">Share Usage Data</p>
                <p className="text-xs text-text-secondary">
                  Help us improve our services
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.privacy.shareData} onChange={() => handleToggle('privacy', 'shareData')} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
      <div className="luxury-card overflow-hidden mb-5">
        <div className="p-4 border-b border-color">
          <h2 className="font-medium text-text">Language</h2>
        </div>
        <div className="p-4">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-4">
              <GlobeIcon size={20} />
            </div>
            <select value={settings.language} onChange={handleLanguageChange} className="luxury-input flex-1">
              {languages.map(lang => <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>)}
            </select>
          </div>
        </div>
      </div>
    </div>;
}