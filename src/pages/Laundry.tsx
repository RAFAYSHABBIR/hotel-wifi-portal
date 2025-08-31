import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { toast } from 'sonner';
const LAUNDRY_SERVICES = [{
  key: 'wash_fold',
  label: 'Wash & Fold',
  price: 15
}, {
  key: 'dry_clean',
  label: 'Dry Cleaning',
  price: 25
}, {
  key: 'press',
  label: 'Press/Iron',
  price: 10
}];
const PICKUP_TIMES = [{
  value: 'ASAP',
  label: 'As Soon As Possible'
}, {
  value: '09:00-10:00',
  label: '9:00 AM - 10:00 AM'
}, {
  value: '10:00-11:00',
  label: '10:00 AM - 11:00 AM'
}, {
  value: '14:00-15:00',
  label: '2:00 PM - 3:00 PM'
}, {
  value: '15:00-16:00',
  label: '3:00 PM - 4:00 PM'
}];
export default function LaundryPage() {
  const [selectedService, setSelectedService] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [pickupTime, setPickupTime] = useState('ASAP');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const selectedServiceObj = LAUNDRY_SERVICES.find(s => s.key === selectedService);
  const estimatedPrice = selectedServiceObj ? selectedServiceObj.price * quantity : 0;
  const handleSubmit = async () => {
    if (!selectedService) {
      toast.error('Please select a laundry service');
      return;
    }
    setIsSubmitting(true);
    try {
      const request = {
        service_type: selectedService,
        qty: quantity,
        pickup_time: pickupTime === 'ASAP' ? null : pickupTime,
        notes,
        price_estimate: estimatedPrice
      };
      // In a real app, this would send the request to the backend
      await api('/v1/laundry/requests', {
        method: 'POST',
        body: JSON.stringify(request)
      });
      toast.success('Laundry request submitted successfully!');
      navigate('/requests');
    } catch (error) {
      toast.error('Failed to submit request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return <div className="page-container">
      <h1 className="page-title">Laundry Service</h1>
      <div className="luxury-card mb-4">
        <h2 className="font-medium mb-3 p-4 border-b border-color text-text">
          Select Service
        </h2>
        <div className="space-y-2 p-4">
          {LAUNDRY_SERVICES.map(service => <button key={service.key} onClick={() => setSelectedService(service.key)} className={`w-full border rounded-xl p-4 text-left ${selectedService === service.key ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' : 'border-color'}`}>
              <div className="flex justify-between">
                <span className="text-text">{service.label}</span>
                <span className="text-text-secondary">
                  ${service.price.toFixed(2)} per item
                </span>
              </div>
            </button>)}
        </div>
      </div>
      <div className="luxury-card mb-4">
        <h2 className="font-medium mb-3 p-4 border-b border-color text-text">
          Quantity
        </h2>
        <div className="flex items-center p-4">
          <button onClick={() => setQuantity(prev => Math.max(1, prev - 1))} className="px-3 py-1 border border-color rounded-l-lg text-text" disabled={quantity <= 1}>
            -
          </button>
          <input type="number" min="1" value={quantity} onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} className="w-16 text-center border-t border-b border-color py-1 bg-card text-text" />
          <button onClick={() => setQuantity(prev => prev + 1)} className="px-3 py-1 border border-color rounded-r-lg text-text">
            +
          </button>
          <span className="ml-3 text-text-secondary">items</span>
        </div>
      </div>
      <div className="luxury-card mb-4">
        <h2 className="font-medium mb-3 p-4 border-b border-color text-text">
          Pickup Time
        </h2>
        <div className="p-4">
          <select value={pickupTime} onChange={e => setPickupTime(e.target.value)} className="w-full p-2 border border-color rounded-lg bg-card text-text">
            {PICKUP_TIMES.map(time => <option key={time.value} value={time.value}>
                {time.label}
              </option>)}
          </select>
        </div>
      </div>
      <div className="luxury-card mb-4">
        <h2 className="font-medium mb-3 p-4 border-b border-color text-text">
          Special Instructions
        </h2>
        <div className="p-4">
          <textarea value={notes} onChange={e => setNotes(e.target.value)} className="w-full p-2 border border-color rounded-lg bg-card text-text" rows={3} placeholder="Any special handling instructions" />
        </div>
      </div>
      {selectedService && <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 mb-4 border border-blue-200 dark:border-blue-800">
          <div className="flex justify-between">
            <span className="text-text">Estimated Price:</span>
            <span className="font-bold text-text">
              ${estimatedPrice.toFixed(2)}
            </span>
          </div>
          <p className="text-sm text-text-secondary mt-2">
            Final price may vary based on actual items processed.
          </p>
        </div>}
      <button onClick={handleSubmit} disabled={isSubmitting || !selectedService} className="w-full luxury-button text-white disabled:opacity-50">
        {isSubmitting ? 'Submitting...' : 'Submit Request'}
      </button>
    </div>;
}