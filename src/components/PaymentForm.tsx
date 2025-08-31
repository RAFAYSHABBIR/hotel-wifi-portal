import React, { useState } from 'react';
import { CreditCardIcon, LockIcon } from 'lucide-react';
interface PaymentFormProps {
  onSubmit: (paymentData: PaymentData) => void;
  isProcessing: boolean;
  amount: number;
}
export interface PaymentData {
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
  saveCard: boolean;
}
export function PaymentForm({
  onSubmit,
  isProcessing,
  amount
}: PaymentFormProps) {
  const [paymentData, setPaymentData] = useState<PaymentData>({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    saveCard: false
  });
  const [errors, setErrors] = useState<Partial<PaymentData>>({});
  const formatCardNumber = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    // Add space after every 4 digits
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim().slice(0, 19);
  };
  const formatExpiryDate = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    // Format as MM/YY
    if (digits.length > 2) {
      return `${digits.slice(0, 2)}/${digits.slice(2, 4)}`;
    }
    return digits;
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      value,
      type,
      checked
    } = e.target;
    let formattedValue = value;
    if (name === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (name === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }
    setPaymentData({
      ...paymentData,
      [name]: type === 'checkbox' ? checked : formattedValue
    });
    // Clear error when user starts typing
    if (errors[name as keyof PaymentData]) {
      setErrors({
        ...errors,
        [name]: undefined
      });
    }
  };
  const validateForm = () => {
    const newErrors: Partial<PaymentData> = {};
    // Validate card number (should be 16 digits, spaces removed)
    if (paymentData.cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = 'Please enter a valid 16-digit card number';
    }
    // Validate card holder (should not be empty)
    if (!paymentData.cardHolder.trim()) {
      newErrors.cardHolder = 'Please enter the cardholder name';
    }
    // Validate expiry date (should be in MM/YY format)
    if (!/^\d{2}\/\d{2}$/.test(paymentData.expiryDate)) {
      newErrors.expiryDate = 'Please enter a valid expiry date (MM/YY)';
    } else {
      // Check if card is not expired
      const [month, year] = paymentData.expiryDate.split('/');
      const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
      if (expiryDate < new Date()) {
        newErrors.expiryDate = 'Card has expired';
      }
    }
    // Validate CVV (should be 3 or 4 digits)
    if (!/^\d{3,4}$/.test(paymentData.cvv)) {
      newErrors.cvv = 'Please enter a valid CVV';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(paymentData);
    }
  };
  const getCardType = (cardNumber: string) => {
    const number = cardNumber.replace(/\s/g, '');
    if (/^4/.test(number)) return 'Visa';
    if (/^5[1-5]/.test(number)) return 'Mastercard';
    if (/^3[47]/.test(number)) return 'American Express';
    if (/^6(?:011|5)/.test(number)) return 'Discover';
    return 'Unknown';
  };
  const cardType = getCardType(paymentData.cardNumber);
  return <div className="luxury-card p-5">
      <div className="flex items-center mb-4">
        <CreditCardIcon size={24} className="text-blue-500 mr-3" />
        <h2 className="text-lg font-semibold">Payment Details</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="cardNumber" className="block text-sm font-medium text-text mb-1">
            Card Number
          </label>
          <div className="relative">
            <input id="cardNumber" name="cardNumber" type="text" value={paymentData.cardNumber} onChange={handleChange} placeholder="1234 5678 9012 3456" className={`card-input pr-12 ${errors.cardNumber ? 'border-red-500 focus:ring-red-500' : ''}`} maxLength={19} />
            {cardType !== 'Unknown' && <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm font-medium text-gray-500 dark:text-gray-400">
                {cardType}
              </span>}
          </div>
          {errors.cardNumber && <p className="mt-1 text-sm text-red-600">{errors.cardNumber}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="cardHolder" className="block text-sm font-medium text-text mb-1">
            Cardholder Name
          </label>
          <input id="cardHolder" name="cardHolder" type="text" value={paymentData.cardHolder} onChange={handleChange} placeholder="John Smith" className={`luxury-input ${errors.cardHolder ? 'border-red-500 focus:ring-red-500' : ''}`} />
          {errors.cardHolder && <p className="mt-1 text-sm text-red-600">{errors.cardHolder}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="expiryDate" className="block text-sm font-medium text-text mb-1">
              Expiry Date
            </label>
            <input id="expiryDate" name="expiryDate" type="text" value={paymentData.expiryDate} onChange={handleChange} placeholder="MM/YY" className={`luxury-input ${errors.expiryDate ? 'border-red-500 focus:ring-red-500' : ''}`} maxLength={5} />
            {errors.expiryDate && <p className="mt-1 text-sm text-red-600">{errors.expiryDate}</p>}
          </div>
          <div>
            <label htmlFor="cvv" className="block text-sm font-medium text-text mb-1">
              CVV
            </label>
            <input id="cvv" name="cvv" type="text" value={paymentData.cvv} onChange={handleChange} placeholder="123" className={`luxury-input ${errors.cvv ? 'border-red-500 focus:ring-red-500' : ''}`} maxLength={4} />
            {errors.cvv && <p className="mt-1 text-sm text-red-600">{errors.cvv}</p>}
          </div>
        </div>
        <div className="mb-5">
          <label className="flex items-center">
            <input type="checkbox" name="saveCard" checked={paymentData.saveCard} onChange={handleChange} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
            <span className="ml-2 text-sm text-text-secondary">
              Save card for future payments
            </span>
          </label>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-text-secondary">Amount to pay:</span>
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
            ${amount.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-lg p-2 mb-4">
          <LockIcon size={14} className="mr-1" />
          <span>Your payment information is secure and encrypted</span>
        </div>
        <button type="submit" disabled={isProcessing} className="w-full luxury-button text-white flex items-center justify-center">
          {isProcessing ? 'Processing...' : 'Pay Now'}
        </button>
      </form>
    </div>;
}