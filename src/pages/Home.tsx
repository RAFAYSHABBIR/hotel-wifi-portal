import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsIcon, BedIcon, ShirtIcon, CarIcon, AlertCircleIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function HomePage() {
  const {
    guestInfo
  } = useAuth();
  const serviceCards = [{
    icon: <UtensilsIcon size={24} />,
    title: 'Order Food',
    description: 'Browse our menu and order food directly to your room',
    path: '/menu',
    color: 'text-orange-600',
    gradient: 'bg-orange-50'
  }, {
    icon: <BedIcon size={24} />,
    title: 'Housekeeping',
    description: 'Request room cleaning and other housekeeping services',
    path: '/housekeeping',
    color: 'text-blue-600',
    gradient: 'bg-blue-50'
  }, {
    icon: <ShirtIcon size={24} />,
    title: 'Laundry',
    description: 'Schedule laundry and dry cleaning services',
    path: '/laundry',
    color: 'text-purple-600',
    gradient: 'bg-purple-50'
  }, {
    icon: <CarIcon size={24} />,
    title: 'Transport',
    description: 'Book a taxi or request hotel transportation',
    path: '/transport',
    color: 'text-green-600',
    gradient: 'bg-green-50'
  }, {
    icon: <AlertCircleIcon size={24} />,
    title: 'Complaints',
    description: 'Report an issue or make a special request',
    path: '/complaints',
    color: 'text-red-600',
    gradient: 'bg-red-50'
  }];
  return <div className="page-container">
      {guestInfo && <div className="mb-8 luxury-card p-6 animate-fade-in">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-gradient flex items-center justify-center text-white mr-4">
              {guestInfo.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-medium">
                Welcome, {guestInfo.name}
              </h2>
              <p className="text-gray-500">
                We hope you enjoy your stay with us
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div>
              <p className="text-sm font-medium text-gray-700">
                Room {guestInfo.roomNumber}
              </p>
              <p className="text-sm text-gray-500">
                Checkout:{' '}
                {new Date(guestInfo.checkoutDate).toLocaleDateString()} at 12:00
                PM
              </p>
            </div>
            <div className="mt-3 sm:mt-0">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                Active Stay
              </span>
            </div>
          </div>
        </div>}
      <h2 className="page-title">Guest Services</h2>
      <div className="grid grid-cols-1 gap-4">
        {serviceCards.map((card, index) => <Link key={card.title} to={card.path} className="luxury-card p-5 flex items-center transform transition-all duration-300 hover:translate-x-1 animate-fade-in" style={{
        animationDelay: `${index * 100}ms`
      }}>
            <div className={`service-icon ${card.gradient} ${card.color} mr-5`}>
              {card.icon}
            </div>
            <div>
              <h3 className="text-lg font-semibold">{card.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{card.description}</p>
            </div>
          </Link>)}
      </div>
      <div className="mt-8 p-5 luxury-card bg-blue-gradient text-white">
        <h3 className="text-lg font-medium mb-2">Need Assistance?</h3>
        <p className="text-sm text-blue-100 mb-3">
          Our concierge is available 24/7 to help with any requests
        </p>
        <button className="w-full py-2 px-4 bg-white text-blue-700 rounded-lg font-medium transition hover:bg-blue-50">
          Contact Concierge
        </button>
      </div>
    </div>;
}