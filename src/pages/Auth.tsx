import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScanIcon, ArrowRightIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ThemeToggle } from '../components/ThemeToggle';
export default function AuthPage() {
  const [qrCode, setQrCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const {
    login
  } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      // In a real app, this would send the QR data to the backend
      const success = await login(qrCode);
      if (success) {
        navigate('/');
      } else {
        setError('Invalid QR code. Please try again.');
      }
    } catch (error) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  // For demo purposes, let's add a shortcut button
  const handleDemoLogin = async () => {
    setIsLoading(true);
    setError('');
    try {
      // Use a mock QR code for demo
      const mockQrCode = 'hotel_id=123,stay_id=456,room_no=304,guest_id=789,valid_from=2023-09-01,valid_to=2023-09-15,device_quota=3,nonce=abc123,sig=xyz789';
      const success = await login(mockQrCode);
      if (success) {
        navigate('/');
      } else {
        setError('Demo login failed. Please try again.');
      }
    } catch (error) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  return <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto rounded-full bg-blue-gradient flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"></path>
              <path d="M16.5 9.4 7.55 4.24"></path>
              <polyline points="3.29 7 12 12 20.71 7"></polyline>
              <line x1="12" y1="22" x2="12" y2="12"></line>
              <circle cx="18.5" cy="15.5" r="2.5"></circle>
              <path d="M20.27 17.27 22 19"></path>
            </svg>
          </div>
          <h1 className="text-3xl font-semibold mb-2 text-text">
            Welcome to Luxury Hotel
          </h1>
          <p className="text-text-secondary text-lg">
            Access exclusive guest services
          </p>
          <div className="mt-4">
            <ThemeToggle />
          </div>
        </div>
        <div className="luxury-card p-8 mb-6 animate-fade-in">
          <div className="flex flex-col md:flex-row items-center bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 rounded-xl p-4 mb-6">
            <div className="bg-blue-gradient text-white p-3 rounded-full mr-4 mb-3 md:mb-0">
              <ScanIcon size={24} />
            </div>
            <div>
              <h3 className="font-medium text-text mb-1">
                Quick Authentication
              </h3>
              <p className="text-sm text-text-secondary">
                Find the QR code on your room key card or welcome letter
              </p>
            </div>
          </div>
          {error && <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-5 text-sm text-red-700 dark:text-red-300 animate-fade-in">
              {error}
            </div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label htmlFor="qrCode" className="block text-sm font-medium text-text mb-2">
                QR Code (or enter manually)
              </label>
              <input type="text" id="qrCode" value={qrCode} onChange={e => setQrCode(e.target.value)} className="luxury-input" placeholder="Enter QR code data" />
            </div>
            <button type="submit" disabled={isLoading || !qrCode} className="w-full luxury-button text-white flex items-center justify-center disabled:opacity-50">
              {isLoading ? 'Authenticating...' : 'Authenticate'}
              {!isLoading && <ArrowRightIcon size={18} className="ml-2" />}
            </button>
          </form>
        </div>
        <div className="text-center">
          <button onClick={handleDemoLogin} className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
            Demo: Quick Login
          </button>
        </div>
      </div>
    </div>;
}