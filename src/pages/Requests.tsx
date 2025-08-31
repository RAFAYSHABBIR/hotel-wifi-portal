import React, { useEffect, useState } from 'react';
import { Clock, CheckCircle } from 'lucide-react';
import { api } from '../lib/api';
interface Request {
  id: number;
  type: string;
  status: string;
  created_at: string;
  updated_at: string;
  eta?: string;
  details: any;
}
export default function RequestsPage() {
  const [requests, setRequests] = useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // In a real app, this would fetch the requests from the backend
    // For now, we'll simulate it with mock data
    const fetchRequests = async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Mock data
      const mockRequests: Request[] = [{
        id: 1,
        type: 'housekeeping',
        status: 'COMPLETED',
        created_at: '2023-09-13T10:30:00Z',
        updated_at: '2023-09-13T11:15:00Z',
        details: {
          services: ['make_bed', 'towels']
        }
      }, {
        id: 2,
        type: 'laundry',
        status: 'IN_PROGRESS',
        created_at: '2023-09-14T09:45:00Z',
        updated_at: '2023-09-14T10:00:00Z',
        eta: '2023-09-14T16:00:00Z',
        details: {
          service_type: 'wash_fold',
          qty: 3
        }
      }, {
        id: 3,
        type: 'complaint',
        status: 'ASSIGNED',
        created_at: '2023-09-14T11:20:00Z',
        updated_at: '2023-09-14T11:25:00Z',
        eta: '2023-09-14T13:00:00Z',
        details: {
          category: 'ac',
          description: 'Air conditioning not working properly'
        }
      }];
      setRequests(mockRequests);
      setIsLoading(false);
    };
    fetchRequests();
  }, []);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'ASSIGNED':
        return 'bg-blue-100 text-blue-800';
      case 'IN_PROGRESS':
        return 'bg-purple-100 text-purple-800';
      case 'COMPLETED':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'housekeeping':
        return '🧹';
      case 'laundry':
        return '👕';
      case 'complaint':
        return '⚠️';
      case 'transport':
        return '🚗';
      default:
        return '📋';
    }
  };
  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'housekeeping':
        return 'Housekeeping';
      case 'laundry':
        return 'Laundry';
      case 'complaint':
        return 'Complaint';
      case 'transport':
        return 'Transport';
      default:
        return 'Request';
    }
  };
  const getRequestDetails = (request: Request) => {
    switch (request.type) {
      case 'housekeeping':
        return `Services: ${request.details.services.map((s: string) => s.replace('_', ' ')).join(', ')}`;
      case 'laundry':
        return `${request.details.service_type.replace('_', ' ')}, ${request.details.qty} items`;
      case 'complaint':
        return `${request.details.category}: ${request.details.description.substring(0, 30)}${request.details.description.length > 30 ? '...' : ''}`;
      case 'transport':
        return `To: ${request.details?.destination || 'Destination'}`;
      default:
        return '';
    }
  };
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };
  if (isLoading) {
    return <div className="p-4 max-w-screen-md mx-auto">
        <h1 className="text-xl font-semibold mb-4">Your Requests</h1>
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map(i => <div key={i} className="bg-gray-200 h-24 rounded-xl"></div>)}
        </div>
      </div>;
  }
  if (requests.length === 0) {
    return <div className="p-4 max-w-screen-md mx-auto">
        <h1 className="text-xl font-semibold mb-4">Your Requests</h1>
        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <p className="text-gray-500">You haven't made any requests yet</p>
        </div>
      </div>;
  }
  return <div className="p-4 max-w-screen-md mx-auto">
      <h1 className="text-xl font-semibold mb-4">Your Requests</h1>
      <div className="space-y-4">
        {requests.map(request => <div key={request.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">
                    {getTypeIcon(request.type)}
                  </span>
                  <div>
                    <h2 className="font-medium">
                      {getTypeLabel(request.type)}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {getRequestDetails(request)}
                    </p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                  {request.status.replace(/_/g, ' ')}
                </div>
              </div>
            </div>
            <div className="p-4 flex justify-between items-center">
              <div className="text-gray-500 text-sm">
                {formatDate(request.created_at)}
              </div>
              <div className="flex items-center">
                {request.status !== 'COMPLETED' ? <>
                    <Clock size={16} className="text-blue-600 mr-1" />
                    <span className="text-sm font-medium">
                      {request.eta ? `ETA: ${formatDate(request.eta)}` : 'Processing'}
                    </span>
                  </> : <>
                    <CheckCircle size={16} className="text-green-600 mr-1" />
                    <span className="text-sm font-medium">Completed</span>
                  </>}
              </div>
            </div>
          </div>)}
      </div>
    </div>;
}