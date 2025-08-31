import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCartIcon, ChevronRightIcon, CoffeeIcon, UtensilsIcon, CakeIcon, WineIcon } from 'lucide-react';
import { api } from '../lib/api';
import { useCartStore } from '../store/cartStore';
interface Category {
  id: number;
  name: string;
}
// Custom icons for different menu categories
const getCategoryIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case 'breakfast':
      return <CoffeeIcon size={24} />;
    case 'desserts':
      return <CakeIcon size={24} />;
    case 'drinks':
      return <WineIcon size={24} />;
    default:
      return <UtensilsIcon size={24} />;
  }
};
export default function MenuPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const totalItems = useCartStore(state => state.getTotalItems());
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const data = await api<{
          categories: Category[];
        }>('/v1/menu');
        setCategories(data.categories || []);
      } catch (error) {
        setError('Failed to load menu. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchMenu();
  }, []);
  if (isLoading) {
    return <div className="page-container">
        <h1 className="page-title">Menu</h1>
        <div className="animate-pulse space-y-4">
          {[1, 2, 3, 4].map(i => <div key={i} className="bg-gray-200 h-24 rounded-xl"></div>)}
        </div>
      </div>;
  }
  if (error) {
    return <div className="page-container">
        <h1 className="page-title">Menu</h1>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
        </div>
      </div>;
  }
  return <div className="page-container">
      <div className="flex justify-between items-center mb-6">
        <h1 className="page-title mb-0">Our Menu</h1>
        {totalItems > 0 && <Link to="/checkout" className="flex items-center bg-blue-gradient text-white px-4 py-2 rounded-lg shadow-md transition-transform hover:scale-105">
            <ShoppingCartIcon size={18} className="mr-2" />
            <span className="font-medium">{totalItems}</span>
          </Link>}
      </div>
      <div className="mb-6 p-5 luxury-card bg-blue-50 border border-blue-100">
        <h2 className="text-lg font-medium text-gray-800 mb-2">
          Today's Specials
        </h2>
        <p className="text-sm text-gray-600 mb-3">
          Explore our chef's recommended dishes and seasonal offerings
        </p>
        <Link to="/menu/3" className="text-blue-600 text-sm font-medium flex items-center hover:text-blue-800">
          View Specials <ChevronRightIcon size={16} className="ml-1" />
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {categories.map((category, index) => <Link key={category.id} to={`/menu/${category.id}`} className="luxury-card p-5 flex items-center justify-between animate-fade-in" style={{
        animationDelay: `${index * 100}ms`
      }}>
            <div className="flex items-center">
              <div className={`service-icon bg-blue-50 text-blue-600 mr-4`}>
                {getCategoryIcon(category.name)}
              </div>
              <div>
                <h2 className="text-lg font-semibold">{category.name}</h2>
                <p className="text-sm text-gray-500 mt-1">Browse selection</p>
              </div>
            </div>
            <ChevronRightIcon size={20} className="text-gray-400" />
          </Link>)}
      </div>
      <div className="mt-8 p-5 luxury-card bg-gold-gradient text-white">
        <h3 className="text-lg font-medium mb-2">Private Dining</h3>
        <p className="text-sm mb-3 opacity-90">
          Looking for a special experience? Our private dining services offer
          personalized menus crafted by our executive chef
        </p>
        <button className="w-full py-2 px-4 bg-white text-amber-700 rounded-lg font-medium transition hover:bg-amber-50">
          Inquire Now
        </button>
      </div>
    </div>;
}