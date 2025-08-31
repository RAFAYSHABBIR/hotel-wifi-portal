import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MinusIcon, PlusIcon, TrashIcon, CreditCardIcon, HomeIcon, ArrowRightIcon, ShoppingCartIcon } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { api } from '../lib/api';
import { toast } from 'sonner';
import { PaymentForm, PaymentData } from '../components/PaymentForm';
export default function CheckoutPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    getTotalPrice
  } = useCartStore();
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('room');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const navigate = useNavigate();
  const totalPrice = getTotalPrice();
  const handleSubmitOrder = async () => {
    if (items.length === 0) return;
    setIsSubmitting(true);
    try {
      const orderItems = items.map(item => ({
        item_id: item.id,
        qty: item.quantity,
        notes: item.notes
      }));
      const order = {
        items: orderItems,
        payment_method: paymentMethod,
        notes,
        scheduled_for: null,
        tip_amount: 0 // No tip for now
      };
      // In a real app, this would send the order to the backend
      await api('/v1/orders', {
        method: 'POST',
        body: JSON.stringify(order)
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (error) {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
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
      // Submit the order
      await handleSubmitOrder();
    } catch (error) {
      toast.error('Payment processing failed. Please try again.');
      setPaymentProcessing(false);
    }
  };
  if (items.length === 0) {
    return <div className="page-container">
        <h1 className="page-title">Your Cart</h1>
        <div className="luxury-card p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <ShoppingCartIcon size={24} className="text-gray-400 dark:text-gray-500" />
          </div>
          <p className="text-text-secondary mb-4">Your cart is empty</p>
          <button onClick={() => navigate('/menu')} className="luxury-button text-white px-6">
            Browse Menu
          </button>
        </div>
      </div>;
  }
  return <div className="page-container pb-32">
      <h1 className="page-title">Your Order</h1>
      <div className="luxury-card overflow-hidden mb-5 animate-fade-in">
        <div className="p-4 border-b border-color bg-gray-50 dark:bg-gray-800/50">
          <h2 className="font-medium text-text">Order Items</h2>
        </div>
        <div className="divide-y divide-color">
          {items.map(item => <div key={item.id} className="p-5">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-medium text-lg text-text">{item.name}</h3>
                  <div className="text-blue-700 dark:text-blue-400 font-medium">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                <div className="flex items-center">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                    <MinusIcon size={16} />
                  </button>
                  <span className="mx-3 min-w-[24px] text-center font-medium">
                    {item.quantity}
                  </span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                    <PlusIcon size={16} />
                  </button>
                  <button onClick={() => removeItem(item.id)} className="ml-4 p-2 text-red-500 hover:text-red-700 transition-colors">
                    <TrashIcon size={16} />
                  </button>
                </div>
              </div>
              <input type="text" placeholder="Special instructions for this item" value={item.notes} onChange={e => useCartStore.getState().updateNotes(item.id, e.target.value)} className="luxury-input mt-3 text-sm" />
            </div>)}
        </div>
      </div>
      <div className="luxury-card mb-5 animate-fade-in" style={{
      animationDelay: '100ms'
    }}>
        <div className="p-5">
          <h2 className="font-medium text-text mb-3">Order Notes</h2>
          <textarea placeholder="Any special instructions for your order" value={notes} onChange={e => setNotes(e.target.value)} className="luxury-input" rows={3} />
        </div>
      </div>
      <div className="luxury-card mb-5 animate-fade-in" style={{
      animationDelay: '200ms'
    }}>
        <div className="p-5">
          <h2 className="font-medium text-text mb-4">Payment Method</h2>
          <div className="space-y-3">
            <label className="flex items-center p-3 border border-color rounded-lg cursor-pointer transition-colors hover:bg-blue-50 dark:hover:bg-blue-900/20">
              <input type="radio" name="payment" value="room" checked={paymentMethod === 'room'} onChange={() => handlePaymentMethodChange('room')} className="mr-3 h-4 w-4 text-blue-600" />
              <HomeIcon size={20} className="mr-3 text-blue-600 dark:text-blue-400" />
              <span className="text-text">Charge to Room</span>
            </label>
            <label className="flex items-center p-3 border border-color rounded-lg cursor-pointer transition-colors hover:bg-blue-50 dark:hover:bg-blue-900/20">
              <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => handlePaymentMethodChange('card')} className="mr-3 h-4 w-4 text-blue-600" />
              <CreditCardIcon size={20} className="mr-3 text-blue-600 dark:text-blue-400" />
              <span className="text-text">Credit Card</span>
            </label>
          </div>
        </div>
      </div>
      {showPaymentForm && <div className="animate-fade-in" style={{
      animationDelay: '300ms'
    }}>
          <PaymentForm onSubmit={handlePaymentSubmit} isProcessing={paymentProcessing} amount={totalPrice} />
        </div>}
      <div className="fixed bottom-0 left-0 right-0 glass-effect border-t p-4 z-10" style={{
      paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))'
    }}>
        <div className="max-w-screen-md mx-auto">
          <div className="flex justify-between items-center mb-4">
            <span className="font-medium text-text">Total</span>
            <span className="font-bold text-xl text-blue-700 dark:text-blue-400">
              ${totalPrice.toFixed(2)}
            </span>
          </div>
          {!showPaymentForm && <button onClick={handleSubmitOrder} disabled={isSubmitting} className="w-full luxury-button text-white flex items-center justify-center">
              {isSubmitting ? 'Processing Order...' : 'Place Order'}
              {!isSubmitting && <ArrowRightIcon size={18} className="ml-2" />}
            </button>}
        </div>
      </div>
    </div>;
}