import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle } from 'lucide-react';
import { api } from '../lib/api';
interface OrderItem {
  item_id: number;
  name: string;
  qty: number;
  price: number;
}
interface Order {
  id: number;
  status: string;
  items: OrderItem[];
  total: number;
  created_at: string;
  updated_at: string;
  eta?: string;
}
export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await api<{
          orders: Order[];
        }>('/v1/orders');
        setOrders(data.orders || []);
      } catch (error) {
        setError('Failed to load orders. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, []);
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
  if (isLoading) {
    return <div className="p-4 max-w-screen-md mx-auto">
        <h1 className="text-xl font-semibold mb-4">Your Orders</h1>
        <div className="animate-pulse space-y-4">
          {[1, 2].map(i => <div key={i} className="bg-gray-200 h-32 rounded-xl"></div>)}
        </div>
      </div>;
  }
  if (error) {
    return <div className="p-4 max-w-screen-md mx-auto">
        <h1 className="text-xl font-semibold mb-4">Your Orders</h1>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
        </div>
      </div>;
  }
  if (orders.length === 0) {
    return <div className="p-4 max-w-screen-md mx-auto">
        <h1 className="text-xl font-semibold mb-4">Your Orders</h1>
        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <p className="text-gray-500 mb-4">
            You haven't placed any orders yet
          </p>
          <Link to="/menu" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium inline-block">
            Browse Menu
          </Link>
        </div>
      </div>;
  }
  return <div className="p-4 max-w-screen-md mx-auto">
      <h1 className="text-xl font-semibold mb-4">Your Orders</h1>
      <div className="space-y-4">
        {orders.map(order => <Link key={order.id} to={`/orders/${order.id}`} className="block bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-sm text-gray-500">
                    Order #{order.id}
                  </span>
                  <h2 className="font-medium">
                    {order.items.map(item => `${item.name} (${item.qty})`).join(', ')}
                  </h2>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  {order.status.replace(/_/g, ' ')}
                </div>
              </div>
            </div>
            <div className="p-4 flex justify-between items-center">
              <div className="text-gray-500 text-sm">
                {formatDate(order.created_at)}
              </div>
              <div className="flex items-center">
                {order.status !== 'DELIVERED' ? <>
                    <Clock size={16} className="text-blue-600 mr-1" />
                    <span className="text-sm font-medium">
                      {order.eta ? `ETA: ${formatDate(order.eta)}` : 'Processing'}
                    </span>
                  </> : <>
                    <CheckCircle size={16} className="text-green-600 mr-1" />
                    <span className="text-sm font-medium">Completed</span>
                  </>}
              </div>
            </div>
          </Link>)}
      </div>
    </div>;
}