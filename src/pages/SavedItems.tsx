import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, HeartIcon, ShoppingBagIcon, UtensilsIcon } from 'lucide-react';
export default function SavedItemsPage() {
  const navigate = useNavigate();
  // Sample saved items
  const savedItems = [{
    id: 1,
    type: 'food',
    name: 'Grilled Salmon',
    description: 'Fresh salmon with herbs and lemon',
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80'
  }, {
    id: 2,
    type: 'food',
    name: 'Chocolate Dessert',
    description: 'Rich chocolate cake with berries',
    imageUrl: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80'
  }, {
    id: 3,
    type: 'service',
    name: 'Spa Treatment',
    description: 'Full body massage and facial',
    imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80'
  }];
  return <div className="page-container">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate('/profile')} className="mr-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
          <ArrowLeftIcon size={20} />
        </button>
        <h1 className="page-title mb-0">Saved Items</h1>
      </div>
      {savedItems.length > 0 ? <div className="grid grid-cols-1 gap-4">
          {savedItems.map(item => <div key={item.id} className="luxury-card overflow-hidden animate-fade-in">
              <div className="relative h-40">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                <button className="absolute top-3 right-3 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md text-red-500">
                  <HeartIcon size={18} fill="currentColor" />
                </button>
                <div className="absolute bottom-3 left-3">
                  <span className="text-xs bg-black bg-opacity-70 text-white px-2 py-1 rounded uppercase">
                    {item.type}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-text">{item.name}</h3>
                <p className="text-text-secondary text-sm mt-1">
                  {item.description}
                </p>
                <div className="mt-4 flex justify-between">
                  {item.type === 'food' ? <button className="py-2 px-4 bg-blue-600 dark:bg-blue-700 text-white rounded-lg text-sm font-medium flex items-center">
                      <ShoppingBagIcon size={16} className="mr-2" />
                      Order Again
                    </button> : <button className="py-2 px-4 bg-purple-600 dark:bg-purple-700 text-white rounded-lg text-sm font-medium flex items-center">
                      <UtensilsIcon size={16} className="mr-2" />
                      Book Service
                    </button>}
                  <button className="py-2 px-4 border border-gray-300 dark:border-gray-600 text-text-secondary rounded-lg text-sm">
                    Remove
                  </button>
                </div>
              </div>
            </div>)}
        </div> : <div className="luxury-card p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <HeartIcon size={24} className="text-gray-400 dark:text-gray-500" />
          </div>
          <p className="text-text-secondary mb-4">
            You don't have any saved items yet
          </p>
          <button onClick={() => navigate('/menu')} className="luxury-button text-white px-6">
            Browse Menu
          </button>
        </div>}
    </div>;
}