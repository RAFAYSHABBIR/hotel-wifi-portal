import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, CreditCardIcon, PlusIcon, TrashIcon } from 'lucide-react';
import { PaymentForm, PaymentData } from '../components/PaymentForm';
import { toast } from 'sonner';
export default function PaymentMethodsPage() {
  const navigate = useNavigate();
  const [showAddCard, setShowAddCard] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  // Sample saved payment methods
  const [paymentMethods, setPaymentMethods] = useState([{
    id: 1,
    cardType: 'Visa',
    lastFour: '4242',
    expiryDate: '12/24',
    cardholderName: 'John Smith',
    isDefault: true
  }, {
    id: 2,
    cardType: 'Mastercard',
    lastFour: '5555',
    expiryDate: '10/25',
    cardholderName: 'John Smith',
    isDefault: false
  }]);
  const handleAddCard = (paymentData: PaymentData) => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      const newCard = {
        id: Date.now(),
        cardType: paymentData.cardNumber.startsWith('4') ? 'Visa' : 'Mastercard',
        lastFour: paymentData.cardNumber.replace(/\s/g, '').slice(-4),
        expiryDate: paymentData.expiryDate,
        cardholderName: paymentData.cardHolder,
        isDefault: paymentData.saveCard
      };
      if (paymentData.saveCard) {
        // If new card is default, update other cards
        setPaymentMethods(prev => prev.map(card => ({
          ...card,
          isDefault: false
        })).concat(newCard));
      } else {
        setPaymentMethods(prev => [...prev, newCard]);
      }
      setIsProcessing(false);
      setShowAddCard(false);
      toast.success('Payment method added successfully');
    }, 1500);
  };
  const handleRemoveCard = (id: number) => {
    setPaymentMethods(prev => prev.filter(card => card.id !== id));
    toast.success('Payment method removed');
  };
  const handleSetDefault = (id: number) => {
    setPaymentMethods(prev => prev.map(card => ({
      ...card,
      isDefault: card.id === id
    })));
    toast.success('Default payment method updated');
  };
  return <div className="page-container pb-20">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate('/profile')} className="mr-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
          <ArrowLeftIcon size={20} />
        </button>
        <h1 className="page-title mb-0">Payment Methods</h1>
      </div>
      {paymentMethods.length > 0 && !showAddCard && <div className="luxury-card overflow-hidden mb-5">
          <div className="p-4 border-b border-color">
            <h2 className="font-medium text-text">Saved Cards</h2>
          </div>
          <div className="divide-y divide-color">
            {paymentMethods.map(card => <div key={card.id} className="p-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-4">
                      <CreditCardIcon size={20} />
                    </div>
                    <div>
                      <div className="flex items-center">
                        <p className="font-medium text-text">
                          {card.cardType} •••• {card.lastFour}
                        </p>
                        {card.isDefault && <span className="ml-2 text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">
                            Default
                          </span>}
                      </div>
                      <p className="text-sm text-text-secondary">
                        Expires {card.expiryDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex">
                    {!card.isDefault && <>
                        <button onClick={() => handleSetDefault(card.id)} className="text-xs mr-2 text-blue-600 dark:text-blue-400">
                          Set Default
                        </button>
                        <button onClick={() => handleRemoveCard(card.id)} className="text-red-500 p-1">
                          <TrashIcon size={16} />
                        </button>
                      </>}
                  </div>
                </div>
              </div>)}
          </div>
        </div>}
      {showAddCard ? <div className="animate-fade-in">
          <PaymentForm onSubmit={handleAddCard} isProcessing={isProcessing} amount={0} />
          <button onClick={() => setShowAddCard(false)} className="w-full mt-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-text-secondary">
            Cancel
          </button>
        </div> : <button onClick={() => setShowAddCard(true)} className="w-full luxury-button text-white flex items-center justify-center">
          <PlusIcon size={18} className="mr-2" />
          Add Payment Method
        </button>}
    </div>;
}