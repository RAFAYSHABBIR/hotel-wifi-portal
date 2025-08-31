// API utility for making authenticated requests
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  // In a real app, this would point to your actual API
  const API_BASE = 'https://api.hotelportal.example';
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        // In a real app, we'd include the JWT token here
        ...(init.headers || {})
      },
      ...init
    });
    if (res.status === 401) {
      // Try to refresh the token
      const refreshRes = await fetch(`${API_BASE}/v1/auth/refresh`, {
        method: 'POST',
        credentials: 'include'
      });
      if (!refreshRes.ok) {
        // If refresh fails, redirect to auth
        localStorage.removeItem('hotel_auth');
        localStorage.removeItem('hotel_guest_info');
        window.location.href = '/auth';
        throw new Error('Session expired');
      }
      // Retry the original request
      const retry = await fetch(`${API_BASE}${path}`, {
        ...init,
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...(init.headers || {})
        }
      });
      if (!retry.ok) {
        throw new Error(await retry.text());
      }
      return (await retry.json()) as T;
    }
    if (!res.ok) {
      throw new Error(await res.text());
    }
    return (await res.json()) as T;
  } catch (error) {
    console.error('API request failed:', error);
    // For now, return mock data based on the path
    // In a real app, this would be removed
    return getMockData(path) as T;
  }
}
// Mock data for development
function getMockData(path: string): any {
  // Menu data
  if (path === '/v1/menu') {
    return {
      categories: [{
        id: 1,
        name: 'Breakfast'
      }, {
        id: 2,
        name: 'Lunch'
      }, {
        id: 3,
        name: 'Dinner'
      }, {
        id: 4,
        name: 'Desserts'
      }, {
        id: 5,
        name: 'Drinks'
      }],
      items: [{
        id: 101,
        category_id: 1,
        name: 'Continental Breakfast',
        desc: 'Assorted pastries, fresh fruit, yogurt, and coffee',
        price: 12.99,
        currency: 'USD',
        allergens: ['gluten', 'dairy'],
        photo_url: 'https://images.unsplash.com/photo-1533089860892-a9c9970ae03a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
        active: true
      }, {
        id: 102,
        category_id: 1,
        name: 'American Breakfast',
        desc: 'Eggs, bacon, toast, and hash browns',
        price: 14.99,
        currency: 'USD',
        allergens: ['gluten', 'eggs'],
        photo_url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
        active: true
      }, {
        id: 201,
        category_id: 2,
        name: 'Caesar Salad',
        desc: 'Romaine lettuce, croutons, parmesan cheese, and Caesar dressing',
        price: 10.99,
        currency: 'USD',
        allergens: ['gluten', 'dairy', 'eggs'],
        photo_url: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
        active: true
      }, {
        id: 202,
        category_id: 2,
        name: 'Club Sandwich',
        desc: 'Turkey, bacon, lettuce, tomato, and mayo on toasted bread',
        price: 13.99,
        currency: 'USD',
        allergens: ['gluten', 'eggs'],
        photo_url: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
        active: true
      }]
    };
  }
  // Orders data
  if (path === '/v1/orders') {
    return {
      orders: [{
        id: 1001,
        status: 'DELIVERED',
        items: [{
          item_id: 101,
          name: 'Continental Breakfast',
          qty: 1,
          price: 12.99
        }],
        total: 12.99,
        created_at: '2023-09-13T08:30:00Z',
        updated_at: '2023-09-13T09:15:00Z'
      }, {
        id: 1002,
        status: 'IN_PREP',
        items: [{
          item_id: 202,
          name: 'Club Sandwich',
          qty: 1,
          price: 13.99
        }, {
          item_id: 501,
          name: 'Iced Tea',
          qty: 2,
          price: 3.99
        }],
        total: 21.97,
        created_at: '2023-09-14T12:45:00Z',
        updated_at: '2023-09-14T12:50:00Z',
        eta: '2023-09-14T13:15:00Z'
      }]
    };
  }
  // Default empty response
  return {};
}