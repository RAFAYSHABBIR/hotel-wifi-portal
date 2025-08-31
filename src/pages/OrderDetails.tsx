import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, MessageCircle } from 'lucide-react';
import { api } from '../lib/api';
interface OrderItem {
  item_id: number;
  name: string;
  qty: number;
  price: number;
  notes?: string;
}
interface Order {
  id: number;
  status: string;
  items: OrderItem[];
  total: number;
  created_at: string;
  updated_at: string;
  eta?: string;
  notes?: string;
}
export default function OrderDetailsPage() {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        // In a real app, this would fetch the specific order
        // For now, we'll simulate it with mock data
        const data = await api<{
          orders: Order[];
        }>('/v1/orders');
        const orderData = data.orders.find(o => o.id === Number(id)) || null;
        if (orderData) {
          setOrder(orderData);
        } else {
          setError('Order not found');
        }
      } catch (error) {
        setError('Failed to load order details. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrderDetails();
  }, [id]);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PLACED':
        return 'bg-yellow-100 text-yellow-800';
      case 'ACCEPTED':
        return 'bg-blue-100 text-blue-800';
      case 'IN_PREP':
        return 'bg-purple-100 text-purple-800';
      case 'OUT_FOR_DELIVERY':
        return 'bg-orange-100 text-orange-800';
      case 'DELIVERED':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };
  const getStatusSteps = () => {
    const steps = [{
      key: 'PLACED',
      label: 'Order Placed'
    }, {
      key: 'ACCEPTED',
      label: 'Accepted'
    }, {
      key: 'IN_PREP',
      label: 'In Preparation'
    }, {
      key: 'OUT_FOR_DELIVERY',
      label: 'Out for Delivery'
    }, {
      key: 'DELIVERED',
      label: 'Delivered'
    }];
    const currentIndex = steps.findIndex(step => step.key === order?.status);
    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      current: index === currentIndex
    }));
  };
  if (isLoading) {
    return <div className="p-4 max-w-screen-md mx-auto">
        <div className="animate-pulse space-y-4">
          <div className="bg-gray-200 h-8 w-3/4 rounded"></div>
          <div className="bg-gray-200 h-32 rounded-xl"></div>
          <div className="bg-gray-200 h-24 rounded-xl"></div>
          <div className="bg-gray-200 h-40 rounded-xl"></div>
        </div>
      </div>;
  }
  if (error || !order) {
    return <div className="p-4 max-w-screen-md mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error || 'Order not found'}
        </div>
        <button onClick={() => navigate('/orders')} className="mt-4 text-blue-600 font-medium">
          Back to Orders
        </button>
      </div>;
  }
  const statusSteps = getStatusSteps();
  return <div className="p-4 max-w-screen-md mx-auto">
      <h1 className="text-xl font-semibold mb-2">Order #{order.id}</h1>
      <p className="text-gray-500 mb-4">
        Placed on {formatDate(order.created_at)}
      </p>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-4">
        <div className="p-4 border-b">
          <div className="flex justify-between items-center">
            <h2 className="font-medium">Status</h2>
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
              {order.status.replace(/_/g, ' ')}
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="space-y-4">
            {statusSteps.map((step, index) => <div key={step.key} className="flex items-center">
                <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${step.completed ? 'bg-green-100' : 'bg-gray-100'}`}>
                  {step.completed ? <CheckCircle size={16} className="text-green-600" /> : <div className="h-3 w-3 rounded-full bg-gray-300"></div>}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${step.current ? 'text-blue-600' : ''}`}>
                    {step.label}
                  </p>
                  {step.key === order.status && order.eta && <p className="text-xs text-gray-500 flex items-center mt-1">
                      <Clock size={12} className="mr-1" />
                      ETA: {formatDate(order.eta)}
                    </p>}
                </div>
                {index < statusSteps.length - 1 && <div className={`ml-4 h-10 w-0.5 ${step.completed ? 'bg-green-100' : 'bg-gray-100'}`}></div>}
              </div>)}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-4">
        <div className="p-4 border-b">
          <h2 className="font-medium">Order Items</h2>
        </div>
        <div className="divide-y">
          {order.items.map(item => <div key={item.item_id} className="p-4">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-gray-500">Quantity: {item.qty}</p>
                  {item.notes && <p className="text-xs text-gray-500 mt-1">
                      Note: {item.notes}
                    </p>}
                </div>
                <div className="text-right">
                  <p className="font-medium">
                    ${(item.price * item.qty).toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>
              </div>
            </div>)}
        </div>
        <div className="p-4 bg-gray-50">
          <div className="flex justify-between font-medium">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      {order.notes && <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-4">
          <div className="p-4 border-b">
            <h2 className="font-medium">Order Notes</h2>
          </div>
          <div className="p-4">
            <p className="text-gray-700">{order.notes}</p>
          </div>
        </div>}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b">
          <h2 className="font-medium">Need Help?</h2>
        </div>
        <div className="p-4">
          <button className="w-full py-2 border border-blue-600 text-blue-600 rounded-lg font-medium flex items-center justify-center">
            <MessageCircle size={18} className="mr-2" />
            Chat with Kitchen Staff
          </button>
        </div>
      </div>
    </div>;
}