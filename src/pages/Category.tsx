import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCartIcon, PlusIcon, ArrowLeftIcon, UtensilsIcon } from 'lucide-react';
import { api } from '../lib/api';
import { useCartStore } from '../store/cartStore';
interface MenuItem {
  id: number;
  category_id: number;
  name: string;
  desc: string;
  price: number;
  currency: string;
  allergens: string[];
  photo_url: string;
  active: boolean;
}
interface Category {
  id: number;
  name: string;
}
// Backup images in case the original ones fail to load
const FALLBACK_IMAGES = {
  breakfast: 'https://images.unsplash.com/photo-1533089860892-a9c9970ae03a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
  lunch: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
  dinner: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
  dessert: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
  drinks: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
  default: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80'
};
export default function CategoryPage() {
  const {
    categoryId
  } = useParams<{
    categoryId: string;
  }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});
  const {
    addItem,
    getTotalItems
  } = useCartStore();
  const totalItems = getTotalItems();
  useEffect(() => {
    const fetchCategoryItems = async () => {
      try {
        const data = await api<{
          categories: Category[];
          items: MenuItem[];
        }>('/v1/menu');
        const categoryData = data.categories.find(c => c.id === Number(categoryId)) || null;
        setCategory(categoryData);
        const categoryItems = data.items.filter(item => item.category_id === Number(categoryId) && item.active);
        setItems(categoryItems);
      } catch (error) {
        setError('Failed to load menu items. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategoryItems();
  }, [categoryId]);
  const handleImageError = (itemId: number) => {
    setImageErrors(prev => ({
      ...prev,
      [itemId]: true
    }));
  };
  const getFallbackImage = (categoryName: string | undefined) => {
    if (!categoryName) return FALLBACK_IMAGES.default;
    const lowerCaseName = categoryName.toLowerCase();
    if (lowerCaseName.includes('breakfast')) return FALLBACK_IMAGES.breakfast;
    if (lowerCaseName.includes('lunch')) return FALLBACK_IMAGES.lunch;
    if (lowerCaseName.includes('dinner')) return FALLBACK_IMAGES.dinner;
    if (lowerCaseName.includes('dessert')) return FALLBACK_IMAGES.dessert;
    if (lowerCaseName.includes('drink')) return FALLBACK_IMAGES.drinks;
    return FALLBACK_IMAGES.default;
  };
  if (isLoading) {
    return <div className="page-container">
        <h1 className="page-title">Loading...</h1>
        <div className="animate-pulse space-y-6">
          {[1, 2, 3].map(i => <div key={i} className="bg-gray-200 dark:bg-gray-800 h-64 rounded-xl"></div>)}
        </div>
      </div>;
  }
  if (error) {
    return <div className="page-container">
        <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-4 text-red-700 dark:text-red-300">
          {error}
        </div>
      </div>;
  }
  return <div className="page-container">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <Link to="/menu" className="mr-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
            <ArrowLeftIcon size={20} />
          </Link>
          <h1 className="page-title mb-0">{category?.name || 'Menu'}</h1>
        </div>
        {totalItems > 0 && <Link to="/checkout" className="flex items-center bg-blue-gradient text-white px-4 py-2 rounded-lg shadow-md transition-transform hover:scale-105">
            <ShoppingCartIcon size={18} className="mr-2" />
            <span className="font-medium">{totalItems}</span>
          </Link>}
      </div>
      {items.length === 0 ? <div className="luxury-card p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <UtensilsIcon size={24} className="text-gray-400 dark:text-gray-500" />
          </div>
          <p className="text-text-secondary mb-4">
            No items available in this category.
          </p>
          <Link to="/menu" className="text-blue-600 dark:text-blue-400 font-medium inline-flex items-center hover:text-blue-800 dark:hover:text-blue-300">
            <ArrowLeftIcon size={16} className="mr-1" />
            Back to Menu
          </Link>
        </div> : <div className="grid grid-cols-1 gap-6">
          {items.map((item, index) => <div key={item.id} className="luxury-card overflow-hidden animate-fade-in" style={{
        animationDelay: `${index * 100}ms`
      }}>
              <div className="relative h-56 overflow-hidden">
                <img src={imageErrors[item.id] ? getFallbackImage(category?.name) : item.photo_url} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" onError={() => handleImageError(item.id)} />
                {item.allergens.length > 0 && <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
                    {item.allergens.map(allergen => <span key={allergen} className="text-xs bg-black bg-opacity-70 text-white px-2 py-1 rounded">
                        {allergen}
                      </span>)}
                  </div>}
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-semibold text-text">
                      {item.name}
                    </h2>
                    <p className="text-text-secondary mt-2">{item.desc}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="text-lg font-medium text-blue-700 dark:text-blue-400">
                      {item.currency === 'USD' ? '$' : item.currency}{' '}
                      {item.price.toFixed(2)}
                    </div>
                    <button onClick={() => addItem({
                id: item.id,
                name: item.name,
                price: item.price
              })} className="mt-3 bg-blue-gradient text-white p-3 rounded-full shadow-md transition-transform hover:scale-110" aria-label={`Add ${item.name} to cart`}>
                      <PlusIcon size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>)}
        </div>}
    </div>;
}