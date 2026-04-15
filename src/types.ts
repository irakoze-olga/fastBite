export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description?: string;
}

export interface RestaurantTable {
  id: string;
  label: string;
  capacity: number;
}

export interface Restaurant {
  id: string;
  ownerId?: string;
  name: string;
  cuisine?: string;
  rating?: number;
  deliveryTime?: string;
  address?: string;
  image?: string;
  tables: RestaurantTable[];
  menu: MenuItem[];
}

export interface Booking {
  id: string;
  clientId: string;
  restaurantId: string;
  tableId: string;
  guests?: number;
  date: string;
  time: string;
  status: string;
  notes?: string;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  clientId: string;
  restaurantId: string;
  bookingId?: string;
  items: OrderItem[];
  total: number;
  orderType: string;
  status: string;
  createdAt: string;
}
