import React, { useEffect, useMemo, useState } from 'react';
import { CalendarClock, ChefHat, Minus, Plus, ReceiptText, Search, ShoppingBag, Star, Users } from 'lucide-react';
import api from '../api';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import type { Booking, MenuItem, Order, Restaurant } from '../types';

type Cart = Record<string, number>;

const fallbackImages = [
  'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=900&auto=format&fit=crop',
];

const currency = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
  maximumFractionDigits: 0,
});

const ClientDashboard: React.FC = () => {
  const { user } = useAuth();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<Cart>({});
  const [query, setQuery] = useState('');
  const [bookingForm, setBookingForm] = useState({
    tableId: '',
    guests: 2,
    date: new Date().toISOString().slice(0, 10),
    time: '19:00',
    notes: '',
  });
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const selectedRestaurant = useMemo(
    () => restaurants.find((restaurant) => restaurant.id === selectedRestaurantId) || restaurants[0],
    [restaurants, selectedRestaurantId],
  );

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const value = `${restaurant.name} ${restaurant.cuisine} ${restaurant.address}`.toLowerCase();
    return value.includes(query.toLowerCase());
  });

  const cartItems = useMemo(() => {
    if (!selectedRestaurant) return [];

    return Object.entries(cart)
      .map(([menuItemId, quantity]) => {
        const menuItem = selectedRestaurant.menu.find((item) => item.id === menuItemId);
        return menuItem ? { ...menuItem, quantity, subtotal: menuItem.price * quantity } : null;
      })
      .filter(Boolean) as Array<MenuItem & { quantity: number; subtotal: number }>;
  }, [cart, selectedRestaurant]);

  const cartTotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

  const loadData = async () => {
    const [restaurantRes, bookingRes, orderRes] = await Promise.all([
      api.get('/restaurants'),
      api.get(`/bookings/client/${user.id}`),
      api.get(`/orders/client/${user.id}`),
    ]);

    setRestaurants(restaurantRes.data);
    setBookings(bookingRes.data);
    setOrders(orderRes.data);
    setSelectedRestaurantId((current) => current || restaurantRes.data[0]?.id || '');
  };

  useEffect(() => {
    loadData().catch(() => setError('Could not load restaurants right now.'));
  }, []);

  useEffect(() => {
    if (selectedRestaurant?.tables?.[0] && !bookingForm.tableId) {
      setBookingForm((current) => ({ ...current, tableId: selectedRestaurant.tables[0].id }));
    }
  }, [selectedRestaurant?.id]);

  const updateCart = (menuItemId: string, amount: number) => {
    setCart((current) => {
      const nextQuantity = (current[menuItemId] || 0) + amount;
      const next = { ...current };

      if (nextQuantity <= 0) {
        delete next[menuItemId];
      } else {
        next[menuItemId] = nextQuantity;
      }

      return next;
    });
  };

  const handleBooking = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedRestaurant) return;

    setError('');
    setStatus('');

    try {
      const response = await api.post('/bookings/book', {
        restaurantId: selectedRestaurant.id,
        ...bookingForm,
      });
      setStatus(response.data.message);
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Booking failed.');
    }
  };

  const handleOrder = async () => {
    if (!selectedRestaurant || cartItems.length === 0) return;

    setError('');
    setStatus('');

    try {
      const response = await api.post('/orders', {
        restaurantId: selectedRestaurant.id,
        items: cartItems.map((item) => ({ menuItemId: item.id, quantity: item.quantity })),
      });
      setStatus(response.data.message);
      setCart({});
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Order failed.');
    }
  };

  return (
    <AppShell title="Customer dashboard" subtitle="Explore restaurants, reserve tables, and order meals">
      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}
      {status && <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">{status}</div>}

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-3xl font-bold">Restaurants</h2>
            <div className="relative sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full rounded-lg border border-black/10 bg-white py-3 pl-10 pr-3 text-sm outline-none ring-[#f97316]/20 focus:ring-4"
                placeholder="Search food or restaurant"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredRestaurants.map((restaurant, index) => (
              <button
                key={restaurant.id}
                type="button"
                onClick={() => {
                  setSelectedRestaurantId(restaurant.id);
                  setCart({});
                  setBookingForm((current) => ({ ...current, tableId: restaurant.tables[0]?.id || '' }));
                }}
                className={`overflow-hidden rounded-lg border bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                  selectedRestaurant?.id === restaurant.id ? 'border-[#f97316] ring-4 ring-[#f97316]/15' : 'border-black/10'
                }`}
              >
                <img
                  src={fallbackImages[index % fallbackImages.length]}
                  alt={restaurant.name}
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold">{restaurant.name}</h3>
                      <p className="text-sm text-black/55">{restaurant.cuisine}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#181512] px-2 py-1 text-xs font-semibold text-white">
                      <Star size={13} fill="currentColor" /> {restaurant.rating || '4.5'}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-black/55">{restaurant.address} · {restaurant.deliveryTime}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {selectedRestaurant && (
          <aside className="space-y-5">
            <section className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <CalendarClock className="text-[#f97316]" />
                <h2 className="text-xl font-bold">Book a table</h2>
              </div>
              <form onSubmit={handleBooking} className="grid gap-3 sm:grid-cols-2">
                <select
                  value={bookingForm.tableId}
                  onChange={(event) => setBookingForm({ ...bookingForm, tableId: event.target.value })}
                  className="rounded-lg border border-black/10 bg-[#fbf8f3] px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                  required
                >
                  {selectedRestaurant.tables.map((table) => (
                    <option key={table.id} value={table.id}>{table.label} · {table.capacity} seats</option>
                  ))}
                </select>
                <label className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={17} />
                  <input
                    type="number"
                    min="1"
                    value={bookingForm.guests}
                    onChange={(event) => setBookingForm({ ...bookingForm, guests: Number(event.target.value) })}
                    className="w-full rounded-lg border border-black/10 bg-[#fbf8f3] py-3 pl-10 pr-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                  />
                </label>
                <input
                  type="date"
                  value={bookingForm.date}
                  onChange={(event) => setBookingForm({ ...bookingForm, date: event.target.value })}
                  className="rounded-lg border border-black/10 bg-[#fbf8f3] px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                  required
                />
                <input
                  type="time"
                  value={bookingForm.time}
                  onChange={(event) => setBookingForm({ ...bookingForm, time: event.target.value })}
                  className="rounded-lg border border-black/10 bg-[#fbf8f3] px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20"
                  required
                />
                <input
                  value={bookingForm.notes}
                  onChange={(event) => setBookingForm({ ...bookingForm, notes: event.target.value })}
                  className="rounded-lg border border-black/10 bg-[#fbf8f3] px-3 py-3 outline-none focus:ring-4 focus:ring-[#f97316]/20 sm:col-span-2"
                  placeholder="Special request"
                />
                <button className="rounded-lg bg-[#181512] px-4 py-3 font-bold text-white transition hover:bg-black sm:col-span-2">
                  Confirm booking
                </button>
              </form>
            </section>

            <section className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ChefHat className="text-[#f97316]" />
                  <h2 className="text-xl font-bold">Menu</h2>
                </div>
                <span className="text-sm font-semibold text-black/50">{selectedRestaurant.name}</span>
              </div>
              <div className="space-y-3">
                {selectedRestaurant.menu.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 rounded-lg border border-black/10 p-3">
                    <div className="min-w-0">
                      <p className="font-bold">{item.name}</p>
                      <p className="line-clamp-1 text-sm text-black/50">{item.description}</p>
                      <p className="mt-1 text-sm font-bold text-[#f97316]">{currency.format(item.price)}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button type="button" onClick={() => updateCart(item.id, -1)} className="flex h-8 w-8 items-center justify-center rounded-md bg-black/5" title="Remove one">
                        <Minus size={15} />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{cart[item.id] || 0}</span>
                      <button type="button" onClick={() => updateCart(item.id, 1)} className="flex h-8 w-8 items-center justify-center rounded-md bg-[#f97316] text-white" title="Add one">
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={handleOrder}
                disabled={cartItems.length === 0}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#f97316] px-4 py-3 font-bold text-white transition hover:bg-[#ea580c] disabled:cursor-not-allowed disabled:bg-black/20"
              >
                <ShoppingBag size={18} /> Order meal · {currency.format(cartTotal)}
              </button>
            </section>
          </aside>
        )}
      </div>

      <section className="mt-7 grid gap-5 lg:grid-cols-2">
        <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <CalendarClock className="text-[#f97316]" />
            <h2 className="text-xl font-bold">Your bookings</h2>
          </div>
          <div className="space-y-3">
            {bookings.length === 0 && <p className="text-sm text-black/50">No table bookings yet.</p>}
            {bookings.map((booking) => (
              <div key={booking.id} className="rounded-lg bg-[#fbf8f3] p-3">
                <p className="font-bold">{restaurants.find((item) => item.id === booking.restaurantId)?.name || booking.restaurantId}</p>
                <p className="text-sm text-black/55">{booking.date} at {booking.time} · {booking.status}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-black/10 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <ReceiptText className="text-[#f97316]" />
            <h2 className="text-xl font-bold">Your orders</h2>
          </div>
          <div className="space-y-3">
            {orders.length === 0 && <p className="text-sm text-black/50">No meal orders yet.</p>}
            {orders.map((order) => (
              <div key={order.id} className="rounded-lg bg-[#fbf8f3] p-3">
                <p className="font-bold">{restaurants.find((item) => item.id === order.restaurantId)?.name || order.restaurantId}</p>
                <p className="text-sm text-black/55">{order.items.length} item(s) · {currency.format(order.total)} · {order.status}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
};

export default ClientDashboard;
