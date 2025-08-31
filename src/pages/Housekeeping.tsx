import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { toast } from 'sonner';
import { PaymentForm, PaymentData } from '../components/PaymentForm';
const HOUSEKEEPING_PRESETS = [{
  key: 'make_bed',
  label: 'Make Bed',
  price: 0 // Free service
}, {
  key: 'change_sheets',
  label: 'Change Sheets',
  price: 0 // Free service
}, {
  key: 'full_clean',
  label: 'Full Clean',
  price: 0 // Free service
}, {
  key: 'bath_wc',
  label: 'Bath/WC',
  price: 0 // Free service
}, {
  key: 'towels',
  label: 'Fresh Towels',
  price: 0 // Free service
}, {
  key: 'toiletries',
  label: 'Toiletries',
  price: 0 // Free service
}, {
  key: 'turndown',
  label: 'Turn-down Service',
  price: 10 // Premium service with cost
}, {
  key: 'deep_clean',
  label: 'Deep Cleaning',
  price: 25 // Premium service with cost
}];
const TIME_SLOTS = [{
  value: 'ASAP',
  label: 'As Soon As Possible'
}, {
  value: '09:00-10:00',
  label: '9:00 AM - 10:00 AM'
}, {
  value: '10:00-11:00',
  label: '10:00 AM - 11:00 AM'
}, {
  value: '11:00-12:00',
  label: '11:00 AM - 12:00 PM'
}, {
  value: '14:00-15:00',
  label: '2:00 PM - 3:00 PM'
}, {
  value: '15:00-16:00',
  label: '3:00 PM - 4:00 PM'
}, {
  value: '16:00-17:00',
  label: '4:00 PM - 5:00 PM'
}];
export default function HousekeepingPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [timeSlot, setTimeSlot] = useState('ASAP');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('room');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const navigate = useNavigate();
  const toggleService = (key: string) => {
    setSelected(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };
  const calculateTotal = () => {
    return HOUSEKEEPING_PRESETS.reduce((total, service) => {
      if (selected.includes(service.key)) {
        return total + service.price;
      }
      return total;
    }, 0);
  };
  const totalPrice = calculateTotal();
  const hasPaidServices = totalPrice > 0;
  const handlePaymentMethodChange = (method: string) => {
    setPaymentMethod(method);
    setShowPaymentForm(method === 'card');
  };
  const handlePaymentSubmit = async (paymentData: PaymentData) => {
    setPaymentProcessing(true);
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      // In a real app, this would send the payment data to a payment processor
      toast.success('Payment processed successfully!');
      // Submit the request
      await handleSubmit();
    } catch (error) {
      toast.error('Payment processing failed. Please try again.');
      setPaymentProcessing(false);
    }
  };
  const handleSubmit = async () => {
    if (selected.length === 0) {
      toast.error('Please select at least one service');
      return;
    }
    if (hasPaidServices && paymentMethod === 'card' && !showPaymentForm) {
      setShowPaymentForm(true);
      return;
    }
    setIsSubmitting(true);
    try {
      const request = {
        type: selected,
        scheduled_for: timeSlot === 'ASAP' ? null : timeSlot,
        notes,
        payment_method: paymentMethod,
        amount: totalPrice
      };
      // In a real app, this would send the request to the backend
      await api('/v1/housekeeping/requests', {
        method: 'POST',
        body: JSON.stringify(request)
      });
      toast.success('Housekeeping request submitted successfully!');
      navigate('/requests');
    } catch (error) {
      toast.error('Failed to submit request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return <div className="page-container pb-20">
      <h1 className="page-title">Housekeeping</h1>
      <div className="luxury-card p-4 mb-4 animate-fade-in">
        <h2 className="font-medium text-text mb-3">Select Services</h2>
        <div className="grid grid-cols-2 gap-2">
          {HOUSEKEEPING_PRESETS.map(preset => <button key={preset.key} onClick={() => toggleService(preset.key)} className={`border border-color rounded-xl p-4 text-left transition-colors ${selected.includes(preset.key) ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800' : ''}`}>
              <div className="flex justify-between">
                <span className="text-text">{preset.label}</span>
                {preset.price > 0 && <span className="text-blue-600 dark:text-blue-400 font-medium">
                    ${preset.price}
                  </span>}
              </div>
              {preset.price > 0 && <div className="text-xs text-text-secondary mt-1">
                  Premium Service
                </div>}
            </button>)}
        </div>
      </div>
      <div className="luxury-card p-4 mb-4 animate-fade-in" style={{
      animationDelay: '100ms'
    }}>
        <h2 className="font-medium text-text mb-3">When</h2>
        <select value={timeSlot} onChange={e => setTimeSlot(e.target.value)} className="luxury-input">
          {TIME_SLOTS.map(slot => <option key={slot.value} value={slot.value}>
              {slot.label}
            </option>)}
        </select>
      </div>
      <div className="luxury-card p-4 mb-4 animate-fade-in" style={{
      animationDelay: '200ms'
    }}>
        <h2 className="font-medium text-text mb-3">Special Instructions</h2>
        <textarea value={notes} onChange={e => setNotes(e.target.value)} className="luxury-input" rows={3} placeholder="Any special requests or instructions" />
      </div>
      {hasPaidServices && <>
          <div className="luxury-card p-4 mb-4 animate-fade-in" style={{
        animationDelay: '300ms'
      }}>
            <h2 className="font-medium text-text mb-3">Payment Method</h2>
            <div className="space-y-3">
              <label className="flex items-center p-3 border border-color rounded-lg cursor-pointer transition-colors hover:bg-blue-50 dark:hover:bg-blue-900/20">
                <input type="radio" name="payment" value="room" checked={paymentMethod === 'room'} onChange={() => handlePaymentMethodChange('room')} className="mr-3 h-4 w-4 text-blue-600" />
                <span className="text-text">Charge to Room</span>
              </label>
              <label className="flex items-center p-3 border border-color rounded-lg cursor-pointer transition-colors hover:bg-blue-50 dark:hover:bg-blue-900/20">
                <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => handlePaymentMethodChange('card')} className="mr-3 h-4 w-4 text-blue-600" />
                <span className="text-text">Credit Card</span>
              </label>
            </div>
          </div>
          {showPaymentForm && <div className="animate-fade-in" style={{
        animationDelay: '400ms'
      }}>
              <PaymentForm onSubmit={handlePaymentSubmit} isProcessing={paymentProcessing} amount={totalPrice} />
            </div>}
          <div className="luxury-card p-4 mb-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 animate-fade-in" style={{
        animationDelay: '300ms'
      }}>
            <div className="flex justify-between items-center">
              <h2 className="font-medium text-text">Total</h2>
              <span className="text-xl font-bold text-blue-700 dark:text-blue-400">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <p className="text-sm text-text-secondary mt-2">
              Standard housekeeping services are complimentary. Premium services
              are charged to your room or credit card.
            </p>
          </div>
        </>}
      <button onClick={handleSubmit} disabled={isSubmitting || selected.length === 0 || paymentProcessing} className="w-full luxury-button text-white">
        {isSubmitting || paymentProcessing ? 'Processing...' : 'Submit Request'}
      </button>
    </div>;
}