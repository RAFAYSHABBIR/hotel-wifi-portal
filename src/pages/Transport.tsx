import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPinIcon, CarIcon } from 'lucide-react';
import { api } from '../lib/api';
import { toast } from 'sonner';
const RIDE_PROVIDERS = [{
  key: 'uber',
  name: 'Uber',
  icon: '🚗',
  estimate: {
    low: 12,
    high: 15,
    currency: 'USD',
    eta: 5
  },
  deeplink: 'uber://'
}, {
  key: 'lyft',
  name: 'Lyft',
  icon: '🚕',
  estimate: {
    low: 11,
    high: 14,
    currency: 'USD',
    eta: 7
  },
  deeplink: 'lyft://'
}, {
  key: 'indrive',
  name: 'inDrive',
  icon: '🚘',
  estimate: {
    low: 10,
    high: 13,
    currency: 'USD',
    eta: 10
  },
  deeplink: 'indrive://'
}, {
  key: 'hotel',
  name: 'Hotel Car',
  icon: '🏨',
  estimate: {
    low: 25,
    high: 25,
    currency: 'USD',
    eta: 15
  },
  deeplink: null
}];
const POPULAR_DESTINATIONS = [{
  key: 'airport',
  name: 'Airport',
  address: 'International Airport'
}, {
  key: 'downtown',
  name: 'Downtown',
  address: 'City Center'
}, {
  key: 'mall',
  name: 'Shopping Mall',
  address: 'Central Mall'
}, {
  key: 'restaurant',
  name: 'Restaurant District',
  address: 'Food Street'
}];
export default function TransportPage() {
  const [destination, setDestination] = useState('');
  const [customDestination, setCustomDestination] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const handleSelectDestination = (key: string) => {
    setDestination(key);
    setCustomDestination('');
  };
  const handleCustomDestination = (value: string) => {
    setCustomDestination(value);
    setDestination('custom');
  };
  const destinationText = destination === 'custom' ? customDestination : POPULAR_DESTINATIONS.find(d => d.key === destination)?.address || '';
  const handleBookRide = async (providerKey: string) => {
    if (!destination || destination === 'custom' && !customDestination) {
      toast.error('Please select a destination');
      return;
    }
    setSelectedProvider(providerKey);
    setIsSubmitting(true);
    try {
      // In a real app, this would send the request to the backend
      // and/or open the deeplink to the provider's app
      const provider = RIDE_PROVIDERS.find(p => p.key === providerKey);
      if (provider?.key === 'hotel') {
        // Hotel car booking
        const request = {
          from_place: 'Hotel',
          to_place: destinationText,
          vehicle_type: 'sedan',
          time: null // ASAP
        };
        await api('/v1/transport/requests', {
          method: 'POST',
          body: JSON.stringify(request)
        });
        toast.success('Hotel car booked successfully!');
        navigate('/requests');
      } else {
        // For third-party providers, we'd normally open their app
        toast.success(`Opening ${provider?.name} app...`);
        // In a real app: window.location.href = provider.deeplink + encoded_params
        // For demo, we'll just show a message
        setTimeout(() => {
          toast.info(`This would open the ${provider?.name} app with the destination pre-filled.`);
          setIsSubmitting(false);
          setSelectedProvider('');
        }, 2000);
      }
    } catch (error) {
      toast.error('Failed to book ride. Please try again.');
      setIsSubmitting(false);
      setSelectedProvider('');
    }
  };
  return <div className="page-container">
      <h1 className="page-title">Transport</h1>
      <div className="luxury-card mb-4">
        <h2 className="font-medium mb-3 p-4 border-b border-color text-text">
          Where are you going?
        </h2>
        <div className="p-4">
          <div className="flex items-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-4">
            <MapPinIcon size={20} className="text-blue-600 dark:text-blue-400 mr-2" />
            <div className="text-text-secondary">
              From: Hotel (Current Location)
            </div>
          </div>
          <div className="flex items-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <MapPinIcon size={20} className="text-red-600 dark:text-red-400 mr-2" />
            <div className="text-text-secondary">
              To: {destinationText || 'Select Destination'}
            </div>
          </div>
        </div>
        <div className="px-4 pb-4">
          <h3 className="text-sm font-medium mb-2 text-text">
            Popular Destinations
          </h3>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {POPULAR_DESTINATIONS.map(dest => <button key={dest.key} onClick={() => handleSelectDestination(dest.key)} className={`border rounded-xl p-3 text-left ${destination === dest.key ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' : 'border-color'}`}>
                <div className="font-medium text-text">{dest.name}</div>
                <div className="text-sm text-text-secondary">
                  {dest.address}
                </div>
              </button>)}
          </div>
          <h3 className="text-sm font-medium mb-2 text-text">
            Custom Destination
          </h3>
          <input type="text" value={customDestination} onChange={e => handleCustomDestination(e.target.value)} placeholder="Enter address or location" className="w-full p-2 border border-color rounded-lg bg-card text-text" />
        </div>
      </div>
      {destination && (destination !== 'custom' || customDestination) && <div className="luxury-card mb-4">
          <h2 className="font-medium mb-3 p-4 border-b border-color text-text">
            Ride Options
          </h2>
          <div className="space-y-3 p-4">
            {RIDE_PROVIDERS.map(provider => <button key={provider.key} onClick={() => handleBookRide(provider.key)} disabled={isSubmitting} className={`w-full border rounded-xl p-4 text-left ${isSubmitting && selectedProvider === provider.key ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' : 'border-color'}`}>
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{provider.icon}</span>
                    <div>
                      <div className="font-medium text-text">
                        {provider.name}
                      </div>
                      <div className="text-sm text-text-secondary">
                        {provider.estimate.eta} min away
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-text">
                      {provider.estimate.low === provider.estimate.high ? `$${provider.estimate.low}` : `$${provider.estimate.low}-${provider.estimate.high}`}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {isSubmitting && selectedProvider === provider.key ? 'Processing...' : provider.key === 'hotel' ? 'Book Now' : 'Open App'}
                    </div>
                  </div>
                </div>
              </button>)}
          </div>
          <div className="mt-2 text-xs text-text-secondary text-center p-4 border-t border-color">
            Estimates only. Final price shown in the app.
          </div>
        </div>}
    </div>;
}