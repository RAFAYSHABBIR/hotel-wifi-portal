import { create } from 'zustand';
interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  notes: string;
}
interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity' | 'notes'>) => void;
  updateQuantity: (id: number, quantity: number) => void;
  updateNotes: (id: number, notes: string) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}
export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addItem: item => set(state => {
    const existingItem = state.items.find(i => i.id === item.id);
    if (existingItem) {
      return {
        items: state.items.map(i => i.id === item.id ? {
          ...i,
          quantity: i.quantity + 1
        } : i)
      };
    }
    return {
      items: [...state.items, {
        ...item,
        quantity: 1,
        notes: ''
      }]
    };
  }),
  updateQuantity: (id, quantity) => set(state => ({
    items: state.items.map(item => item.id === id ? {
      ...item,
      quantity
    } : item).filter(item => item.quantity > 0)
  })),
  updateNotes: (id, notes) => set(state => ({
    items: state.items.map(item => item.id === id ? {
      ...item,
      notes
    } : item)
  })),
  removeItem: id => set(state => ({
    items: state.items.filter(item => item.id !== id)
  })),
  clearCart: () => set({
    items: []
  }),
  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
  getTotalPrice: () => {
    return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
  }
}));