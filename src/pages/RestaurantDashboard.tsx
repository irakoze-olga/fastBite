import React, { useEffect, useState } from 'react';
import { BarChart3, CalendarDays, ClipboardList, Plus, Save, Store, Trash2, Utensils } from 'lucide-react';
import api from '../api';
import AppShell from '../components/AppShell';
import type { Booking, MenuItem, Order, Restaurant, RestaurantTable } from '../types';

const currency = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
  maximumFractionDigits: 0,
});

interface DashboardStats {
  totalBookings: number;
  recentBookings: Booking[];
  bookingsByDate: Record<string, number>;
}

const emptyRestaurant: Restaurant = {
  id: '',
  name: '',
  cuisine: '',
  rating: 4.5,
  deliveryTime: '25-35 min',
  address: '',
  image: '',
  tables: [],
  menu: [],
};

const RestaurantDashboard: React.FC = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [form, setForm] = useState<Restaurant>(emptyRestaurant);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const revenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);

  const loadRestaurants = async () => {
    const response = await api.get('/restaurants');
    setRestaurants(response.data);
    const nextId = selectedId || response.data[0]?.id || '';
    setSelectedId(nextId);
    return response.data as Restaurant[];
  };

  const loadRestaurantDetails = async (restaurantId: string) => {
    if (!restaurantId) {
      setForm(emptyRestaurant);
      setStats(null);
      setOrders([]);
      return;
    }

    const [restaurantRes, statsRes, ordersRes] = await Promise.all([
      api.get(`/restaurants/${restaurantId}`),
      api.get(`/restaurants/dashboard/${restaurantId}`),
      api.get(`/orders/restaurant/${restaurantId}`),
    ]);

    setForm(restaurantRes.data);
    setStats(statsRes.data);
    setOrders(ordersRes.data);
  };

  useEffect(() => {
    loadRestaurants().catch(() => setError('Could not load restaurants.'));
  }, []);

  useEffect(() => {
    loadRestaurantDetails(selectedId).catch((err) => {
      setError(err.response?.data?.message || 'Could not load restaurant workspace.');
    });
  }, [selectedId]);

  const addTable = () => {
    const nextNumber = form.tables.length + 1;
    setForm({
      ...form,
      tables: [
        ...form.tables,
        { id: `t${Date.now()}`, label: `Table ${nextNumber}`, capacity: 4 },
      ],
    });
  };

  const updateTable = (index: number, nextTable: RestaurantTable) => {
    setForm({
      ...form,
      tables: form.tables.map((table, currentIndex) => (currentIndex === index ? nextTable : table)),
    });
  };

  const removeTable = (index: number) => {
    setForm({ ...form, tables: form.tables.filter((_, currentIndex) => currentIndex !== index) });
  };

  const addMenuItem = () => {
    setForm({
      ...form,
      menu: [
        ...form.menu,
        {
          id: `m${Date.now()}`,
          name: 'New dish',
          category: 'Main',
          price: 95,
          description: '',
        },
      ],
    });
  };

  const updateMenuItem = (index: number, nextItem: MenuItem) => {
    setForm({
      ...form,
      menu: form.menu.map((item, currentIndex) => (currentIndex === index ? nextItem : item)),
    });
  };

  const removeMenuItem = (index: number) => {
    setForm({ ...form, menu: form.menu.filter((_, currentIndex) => currentIndex !== index) });
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setStatus('');

    try {
      const payload = {
        ...form,
        id: form.id || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        rating: Number(form.rating || 4.5),
      };

      const response = await api.post('/restaurants/update', payload);
      setStatus(response.data.message);
      setForm(response.data.data);
      setSelectedId(response.data.data.id);
      await loadRestaurants();
      await loadRestaurantDetails(response.data.data.id);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not save restaurant.');
    }
  };

  const startNewRestaurant = () => {
    setSelectedId('');
    setForm({
      ...emptyRestaurant,
      id: `rest-${Date.now()}`,
      tables: [{ id: 't1', label: 'Table 1', capacity: 4 }],
      menu: [{ id: 'm1', name: 'Signature meal', category: 'Main', price: 99, description: '' }],
    });
    setStats(null);
    setOrders([]);
  };

  return (
    <AppShell title="Restaurant dashboard" subtitle="Manage profile, tables, menu, bookings, and orders">
      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}
      {status && <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">{status}</div>}

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold">Workspace</h2>
          <p className="text-sm text-black/55">Select a restaurant or create a new managed profile.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            value={selectedId}
            onChange={(event) => setSelectedId(event.target.value)}
            className="min-w-64 rounded-lg border border-black/10 bg-white px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
          >
            <option value="">New restaurant</option>
            {restaurants.map((restaurant) => (
              <option key={restaurant.id} value={restaurant.id}>{restaurant.name}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={startNewRestaurant}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#181512] px-4 py-3 font-bold text-white"
          >
            <Plus size={18} /> New
          </button>
        </div>
      </div>

      <section className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f97316]/10 text-[#f97316]">
            <CalendarDays size={20} />
          </div>
          <p className="text-sm text-black/50">Bookings</p>
          <p className="text-3xl font-bold">{stats?.totalBookings || 0}</p>
        </div>
        <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f97316]/10 text-[#f97316]">
            <ClipboardList size={20} />
          </div>
          <p className="text-sm text-black/50">Orders</p>
          <p className="text-3xl font-bold">{orders.length}</p>
        </div>
        <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f97316]/10 text-[#f97316]">
            <BarChart3 size={20} />
          </div>
          <p className="text-sm text-black/50">Revenue</p>
          <p className="text-3xl font-bold">{currency.format(revenue)}</p>
        </div>
      </section>

      <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="space-y-5">
          <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Store className="text-[#f97316]" />
              <h3 className="text-xl font-bold">Restaurant profile</h3>
            </div>
            <div className="grid gap-3">
              <input
                value={form.id}
                onChange={(event) => setForm({ ...form, id: event.target.value })}
                className="rounded-lg border border-black/10 bg-[#fbf8f3] px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                placeholder="Restaurant id"
                required
              />
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="rounded-lg border border-black/10 bg-[#fbf8f3] px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                placeholder="Restaurant name"
                required
              />
              <input
                value={form.cuisine || ''}
                onChange={(event) => setForm({ ...form, cuisine: event.target.value })}
                className="rounded-lg border border-black/10 bg-[#fbf8f3] px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                placeholder="Cuisine"
              />
              <input
                value={form.address || ''}
                onChange={(event) => setForm({ ...form, address: event.target.value })}
                className="rounded-lg border border-black/10 bg-[#fbf8f3] px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                placeholder="Address"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="number"
                  min="1"
                  max="5"
                  step="0.1"
                  value={form.rating || 4.5}
                  onChange={(event) => setForm({ ...form, rating: Number(event.target.value) })}
                  className="rounded-lg border border-black/10 bg-[#fbf8f3] px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                />
                <input
                  value={form.deliveryTime || ''}
                  onChange={(event) => setForm({ ...form, deliveryTime: event.target.value })}
                  className="rounded-lg border border-black/10 bg-[#fbf8f3] px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                  placeholder="25-35 min"
                />
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarDays className="text-[#f97316]" />
                <h3 className="text-xl font-bold">Tables</h3>
              </div>
              <button type="button" onClick={addTable} className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#f97316] text-white" title="Add table">
                <Plus size={17} />
              </button>
            </div>
            <div className="space-y-3">
              {form.tables.map((table, index) => (
                <div key={`${table.id}-${index}`} className="grid gap-2 rounded-lg border border-black/10 p-3 sm:grid-cols-[1fr_90px_36px]">
                  <input
                    value={table.label}
                    onChange={(event) => updateTable(index, { ...table, label: event.target.value })}
                    className="rounded-md bg-[#fbf8f3] px-3 py-2 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                    placeholder="Table label"
                  />
                  <input
                    type="number"
                    min="1"
                    value={table.capacity}
                    onChange={(event) => updateTable(index, { ...table, capacity: Number(event.target.value) })}
                    className="rounded-md bg-[#fbf8f3] px-3 py-2 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                  />
                  <button type="button" onClick={() => removeTable(index)} className="flex h-9 w-9 items-center justify-center rounded-md bg-red-50 text-red-600" title="Remove table">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Utensils className="text-[#f97316]" />
                <h3 className="text-xl font-bold">Menu</h3>
              </div>
              <button type="button" onClick={addMenuItem} className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#f97316] text-white" title="Add menu item">
                <Plus size={17} />
              </button>
            </div>
            <div className="space-y-3">
              {form.menu.map((item, index) => (
                <div key={`${item.id}-${index}`} className="rounded-lg border border-black/10 p-3">
                  <div className="grid gap-2 md:grid-cols-[1fr_120px_90px_36px]">
                    <input
                      value={item.name}
                      onChange={(event) => updateMenuItem(index, { ...item, name: event.target.value })}
                      className="rounded-md bg-[#fbf8f3] px-3 py-2 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                      placeholder="Dish name"
                    />
                    <input
                      value={item.category}
                      onChange={(event) => updateMenuItem(index, { ...item, category: event.target.value })}
                      className="rounded-md bg-[#fbf8f3] px-3 py-2 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                      placeholder="Category"
                    />
                    <input
                      type="number"
                      min="0"
                      value={item.price}
                      onChange={(event) => updateMenuItem(index, { ...item, price: Number(event.target.value) })}
                      className="rounded-md bg-[#fbf8f3] px-3 py-2 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                    />
                    <button type="button" onClick={() => removeMenuItem(index)} className="flex h-9 w-9 items-center justify-center rounded-md bg-red-50 text-red-600" title="Remove menu item">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <input
                    value={item.description || ''}
                    onChange={(event) => updateMenuItem(index, { ...item, description: event.target.value })}
                    className="mt-2 w-full rounded-md bg-[#fbf8f3] px-3 py-2 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                    placeholder="Description"
                  />
                </div>
              ))}
            </div>
            <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#181512] px-4 py-3 font-bold text-white transition hover:bg-black">
              <Save size={18} /> Save restaurant
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-xl font-bold">Recent bookings</h3>
              <div className="space-y-3">
                {!stats?.recentBookings?.length && <p className="text-sm text-black/50">No bookings yet.</p>}
                {stats?.recentBookings?.map((booking) => (
                  <div key={booking.id} className="rounded-lg bg-[#fbf8f3] p-3">
                    <p className="font-bold">{booking.date} at {booking.time}</p>
                    <p className="text-sm text-black/55">{booking.tableId} · {booking.status}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-xl font-bold">Incoming orders</h3>
              <div className="space-y-3">
                {orders.length === 0 && <p className="text-sm text-black/50">No orders yet.</p>}
                {orders.slice(-5).reverse().map((order) => (
                  <div key={order.id} className="rounded-lg bg-[#fbf8f3] p-3">
                    <p className="font-bold">{currency.format(order.total)} · {order.status}</p>
                    <p className="text-sm text-black/55">{order.items.map((item) => `${item.quantity}x ${item.name}`).join(', ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </form>
    </AppShell>
  );
};

export default RestaurantDashboard;
