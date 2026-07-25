import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Clock, 
  Sparkles, 
  Utensils, 
  Calendar, 
  Users, 
  Plus, 
  Minus, 
  ShoppingBag, 
  CheckCircle2, 
  AlertCircle, 
  Flame, 
  CreditCard, 
  QrCode, 
  X
} from 'lucide-react';
import { store } from '../../lib/store';
import { MenuItem, Order, Reservation, QueueEntry } from '../../types';
import { formatINR } from '../../lib/formatters';

export const CustomerView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'MENU' | 'RESERVE' | 'QUEUE' | 'ORDERS'>('MENU');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedDietary, setSelectedDietary] = useState<string>('ALL');
  
  // Cart & Ordering State
  const [tableNumber, setTableNumber] = useState<number>(1);
  const [cart, setCart] = useState<{ menuItem: MenuItem; quantity: number; notes?: string }[]>([]);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [showBillModal, setShowBillModal] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Reservation State
  const [resDate, setResDate] = useState('2026-07-25');
  const [resTime, setResTime] = useState('19:30');
  const [resParty, setResParty] = useState(4);
  const [resNotes, setResNotes] = useState('');
  const [resSuccess, setResSuccess] = useState<Reservation | null>(null);

  // Queue State
  const [qName, setQName] = useState('Aarav Patel');
  const [qPhone, setQPhone] = useState('+91 98765 43210');
  const [qParty, setQParty] = useState(2);
  const [myQueueEntry, setMyQueueEntry] = useState<QueueEntry | null>(null);

  // Pairing Drawer
  const [pairingItem, setPairingItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    const unsub = store.subscribe(() => {
      // Refresh active order if exists
      if (activeOrder) {
        const updated = store.orders.find((o) => o.id === activeOrder.id);
        if (updated) setActiveOrder(updated);
      }
    });
    return unsub;
  }, [activeOrder]);

  const filteredMenu = store.menu.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesDietary = selectedDietary === 'ALL' || item.dietaryTags.includes(selectedDietary as any);
    return matchesSearch && matchesCategory && matchesDietary;
  });

  const addToCart = (item: MenuItem) => {
    if (item.availability === 'UNAVAILABLE') return;
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prev.map((c) => (c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });

    // Smart pairing check
    if (item.recommendedPairingIds && item.recommendedPairingIds.length > 0) {
      const paired = store.menu.find((m) => m.id === item.recommendedPairingIds[0]);
      if (paired && paired.availability !== 'UNAVAILABLE') {
        setPairingItem(paired);
      }
    }
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) =>
      prev
        .map((c) => (c.menuItem.id === itemId ? { ...c, quantity: c.quantity - 1 } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const cartSubtotal = cart.reduce((acc, i) => acc + i.menuItem.price * i.quantity, 0);
  const cartTax = Number((cartSubtotal * 0.05).toFixed(2)); // 5% GST
  const cartTotal = Number((cartSubtotal + cartTax).toFixed(2));

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    const order = store.placeOrder(
      tableNumber,
      'Aarav Patel',
      cart.map((c) => ({
        menuItemId: c.menuItem.id,
        menuItemName: c.menuItem.name,
        price: c.menuItem.price,
        quantity: c.quantity,
        specialNotes: c.notes,
      }))
    );
    setActiveOrder(order);
    setCart([]);
    setActiveTab('ORDERS');
  };

  const handleCreateReservation = (e: React.FormEvent) => {
    e.preventDefault();
    const res = store.createReservation({
      customerName: 'Aarav Patel',
      customerEmail: 'aarav.p@gmail.com',
      customerPhone: '+91 98765 43210',
      partySize: resParty,
      date: resDate,
      time: resTime,
      specialRequests: resNotes,
    });
    setResSuccess(res);
  };

  const handleJoinQueue = (e: React.FormEvent) => {
    e.preventDefault();
    const entry = store.joinQueue(qName, qPhone, qParty);
    setMyQueueEntry(entry);
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-[calc(100vh-4rem)] pb-12 font-sans">
      
      {/* RESTAURANT BRANDING HEADER */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800 p-4 sm:p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Spice Symphony Hyderabad</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">{store.restaurantInfo.name}</h1>
            <p className="text-xs text-slate-400 mt-0.5">{store.restaurantInfo.tagline} • {store.restaurantInfo.cuisine}</p>
          </div>

          <div className="flex items-center space-x-3 bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl text-xs">
            <div className="text-center px-2 border-r border-slate-800">
              <div className="font-extrabold text-amber-400">{store.restaurantInfo.estimatedWaitMinutes} min</div>
              <div className="text-[10px] text-slate-400">Est. Queue Wait</div>
            </div>
            <div className="text-center px-2">
              <div className="font-extrabold text-emerald-400">{store.restaurantInfo.currentOccupancyRate}%</div>
              <div className="text-[10px] text-slate-400 font-bold">Occupancy</div>
            </div>
          </div>
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="sticky top-16 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-4xl mx-auto flex items-center justify-around p-1 text-xs font-bold">
          <button
            onClick={() => setActiveTab('MENU')}
            className={`flex items-center space-x-1.5 py-3 px-4 border-b-2 transition-colors ${
              activeTab === 'MENU' ? 'border-amber-500 text-amber-400 font-black' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Digital Menu</span>
          </button>

          <button
            onClick={() => setActiveTab('RESERVE')}
            className={`flex items-center space-x-1.5 py-3 px-4 border-b-2 transition-colors ${
              activeTab === 'RESERVE' ? 'border-amber-500 text-amber-400 font-black' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Book Table</span>
          </button>

          <button
            onClick={() => setActiveTab('QUEUE')}
            className={`flex items-center space-x-1.5 py-3 px-4 border-b-2 transition-colors ${
              activeTab === 'QUEUE' ? 'border-amber-500 text-amber-400 font-black' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Join Queue</span>
          </button>

          <button
            onClick={() => setActiveTab('ORDERS')}
            className={`flex items-center space-x-1.5 py-3 px-4 border-b-2 transition-colors relative ${
              activeTab === 'ORDERS' ? 'border-amber-500 text-amber-400 font-black' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>My Order & Bill</span>
            {cart.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* TAB CONTENT CONTAINER */}
      <div className="max-w-4xl mx-auto px-4 pt-6">

        {/* TAB 1: DIGITAL MENU */}
        {activeTab === 'MENU' && (
          <div className="space-y-6">
            
            {/* Search & Category Filter */}
            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Hyderabadi dishes (e.g. Biryani, Mirchi Ka Salan, Naan)..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
                <button
                  onClick={() => setSelectedCategory('ALL')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                    selectedCategory === 'ALL' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  All Items
                </button>
                {store.categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                      selectedCategory === cat.id ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Dietary Tags Filter */}
              <div className="flex items-center space-x-2 text-[11px] font-semibold text-slate-400">
                <span>Filter:</span>
                {['ALL', 'VEG', 'NON_VEG', 'HIGH_PROTEIN', 'CHEF_SPECIAL', 'POPULAR'].map((diet) => (
                  <button
                    key={diet}
                    onClick={() => setSelectedDietary(diet)}
                    className={`px-2 py-0.5 rounded border transition-colors ${
                      selectedDietary === diet
                        ? 'bg-slate-800 border-amber-500 text-amber-300 font-bold'
                        : 'border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {diet === 'ALL' ? 'Any Diet' : diet.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredMenu.map((item) => {
                const inCart = cart.find((c) => c.menuItem.id === item.id);
                const isUnavailable = item.availability === 'UNAVAILABLE';
                const isLowStock = item.availability === 'LOW_STOCK' || item.availability === 'LIMITED';

                return (
                  <div
                    key={item.id}
                    className={`bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between transition-all ${
                      isUnavailable ? 'opacity-60 grayscale-[0.3]' : 'hover:border-slate-700'
                    }`}
                  >
                    <div className="relative h-44 w-full bg-slate-950">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                      
                      {/* Live Stock Availability Badge */}
                      <div className="absolute top-3 left-3 flex items-center space-x-1.5">
                        {item.availability === 'AVAILABLE' ? (
                          <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-md text-[10px] font-extrabold flex items-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1" /> Available
                          </span>
                        ) : isLowStock ? (
                          <span className="bg-amber-950/90 text-amber-300 border border-amber-800 px-2 py-0.5 rounded-md text-[10px] font-extrabold flex items-center animate-pulse">
                            <Flame className="w-3 h-3 mr-1 text-amber-400" /> Limited Stock
                          </span>
                        ) : (
                          <span className="bg-rose-950/90 text-rose-300 border border-rose-800 px-2 py-0.5 rounded-md text-[10px] font-extrabold">
                            Sold Out
                          </span>
                        )}
                      </div>

                      {/* Spice Level */}
                      {item.spiceLevel > 0 && (
                        <div className="absolute top-3 right-3 bg-slate-900/80 px-2 py-0.5 rounded text-[10px] font-bold text-amber-400">
                          {'🌶️'.repeat(item.spiceLevel)}
                        </div>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <h3 className="font-extrabold text-sm text-white">{item.name}</h3>
                          <span className="font-black text-amber-400 text-sm font-mono">{formatINR(item.price)}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                        
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {item.dietaryTags.map((tag) => (
                            <span key={tag} className="bg-slate-800 text-slate-300 text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase">
                              {tag.replace('_', ' ')}
                            </span>
                          ))}
                          <span className="text-[10px] text-slate-500 flex items-center ml-auto">
                            <Clock className="w-3 h-3 mr-1" /> {item.preparationTimeMinutes} min prep
                          </span>
                        </div>
                      </div>

                      {/* Add to Cart Controls */}
                      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                        {inCart ? (
                          <div className="flex items-center space-x-3 bg-slate-800 px-2 py-1 rounded-xl w-full justify-between">
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="w-7 h-7 rounded-lg bg-slate-700 text-white font-black flex items-center justify-center hover:bg-slate-600"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-extrabold text-xs text-amber-400">{inCart.quantity} in order</span>
                            <button
                              onClick={() => addToCart(item)}
                              disabled={isUnavailable}
                              className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 font-black flex items-center justify-center hover:bg-amber-400"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addToCart(item)}
                            disabled={isUnavailable}
                            className={`w-full py-2 rounded-xl text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 ${
                              isUnavailable
                                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/10'
                            }`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{isUnavailable ? 'Currently Unavailable' : 'Add to Order'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Smart Pairing Modal Banner */}
            {pairingItem && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/80 to-orange-950/80 border border-amber-800 flex items-center justify-between animate-in fade-in">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-amber-300">Hyderabadi Pairing Suggestion</h4>
                    <p className="text-[11px] text-slate-300">Add <strong>{pairingItem.name}</strong> ({formatINR(pairingItem.price)}) for an authentic dining experience.</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      addToCart(pairingItem);
                      setPairingItem(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400"
                  >
                    Add Pairing
                  </button>
                  <button onClick={() => setPairingItem(null)} className="text-slate-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 2: TABLE RESERVATIONS */}
        {activeTab === 'RESERVE' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div>
              <h2 className="text-lg font-extrabold text-white">Book Your Table at Banjara Hills</h2>
              <p className="text-xs text-slate-400 mt-1">Reserve in advance for Courtyard, Terrace Garden, or Royal VIP Dining.</p>
            </div>

            {resSuccess ? (
              <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-800 text-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-base font-extrabold text-white">Table Reservation Confirmed!</h3>
                <p className="text-xs text-emerald-300">
                  Confirmed for <strong>{resSuccess.customerName}</strong> • Party of {resSuccess.partySize} on {resSuccess.date} at {resSuccess.time}.
                </p>
                <p className="text-[11px] text-slate-400">Assigned Table: Courtyard Reserved</p>
                <button
                  onClick={() => setResSuccess(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-white hover:bg-slate-700"
                >
                  Book Another Reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreateReservation} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Reservation Date</label>
                    <input
                      type="date"
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Time Slot</label>
                    <select
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white"
                    >
                      <option value="12:30">12:30 PM (Lunch)</option>
                      <option value="13:30">1:30 PM (Lunch)</option>
                      <option value="19:00">7:00 PM (Dinner)</option>
                      <option value="19:30">7:30 PM (Dinner Peak)</option>
                      <option value="20:30">8:30 PM (Dinner)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Number of Guests</label>
                  <div className="flex items-center space-x-3">
                    {[2, 4, 6, 8].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setResParty(size)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold border transition-colors ${
                          resParty === size
                            ? 'bg-amber-500 border-amber-500 text-slate-950'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {size} Guests
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Special Occasion or Seating Preference</label>
                  <textarea
                    value={resNotes}
                    onChange={(e) => setResNotes(e.target.value)}
                    placeholder="e.g. Birthday celebration, Terrace garden table view, non-spicy preparation request..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white h-20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-400 transition-colors"
                >
                  Confirm Table Reservation
                </button>
              </form>
            )}
          </div>
        )}

        {/* TAB 3: DIGITAL QUEUE */}
        {activeTab === 'QUEUE' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div>
              <h2 className="text-lg font-extrabold text-white">Live Digital Waitlist</h2>
              <p className="text-xs text-slate-400 mt-1">Join the waitlist remotely for Spice Symphony Banjara Hills.</p>
            </div>

            {myQueueEntry ? (
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-4">
                <div className="inline-block bg-amber-500/10 border border-amber-500/30 px-4 py-1 rounded-full text-amber-400 text-xs font-bold">
                  Digital Queue Token
                </div>
                <div className="text-5xl font-black text-amber-400 tracking-wider">{myQueueEntry.queueNumber}</div>
                <p className="text-xs text-slate-300">
                  Guest: <strong>{myQueueEntry.customerName}</strong> • Party of {myQueueEntry.partySize}
                </p>

                <div className="p-3 bg-slate-900 rounded-xl max-w-xs mx-auto border border-slate-800 flex items-center justify-around text-xs">
                  <div>
                    <div className="text-amber-400 font-extrabold text-sm">~{myQueueEntry.estimatedWaitMinutes} min</div>
                    <div className="text-[10px] text-slate-400">Est. Wait Time</div>
                  </div>
                  <div className="h-8 w-px bg-slate-800" />
                  <div>
                    <div className="text-emerald-400 font-extrabold text-sm">#2 in Queue</div>
                    <div className="text-[10px] text-slate-400 font-bold">Position</div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400">We will send an SMS notification when your table is ready.</p>
              </div>
            ) : (
              <form onSubmit={handleJoinQueue} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Your Name</label>
                    <input
                      type="text"
                      value={qName}
                      onChange={(e) => setQName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Indian Mobile Number for SMS</label>
                    <input
                      type="text"
                      value={qPhone}
                      onChange={(e) => setQPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Party Size</label>
                  <select
                    value={qParty}
                    onChange={(e) => setQParty(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white"
                  >
                    <option value={2}>2 Guests (Est. wait 10 min)</option>
                    <option value={4}>4 Guests (Est. wait 15 min)</option>
                    <option value={6}>6 Guests (Est. wait 22 min)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs transition-colors"
                >
                  Get Digital Queue Token
                </button>
              </form>
            )}
          </div>
        )}

        {/* TAB 4: MY ORDER & BILL */}
        {activeTab === 'ORDERS' && (
          <div className="space-y-6">
            
            {/* Table Selection & Current Cart */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h2 className="text-base font-extrabold text-white">Current Table Order</h2>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-400 font-medium">Seated at Table #:</span>
                  <select
                    value={tableNumber}
                    onChange={(e) => setTableNumber(Number(e.target.value))}
                    className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-amber-400 font-extrabold"
                  >
                    {[1, 2, 3, 4, 5, 8, 12].map((num) => (
                      <option key={num} value={num}>Table #{num}</option>
                    ))}
                  </select>
                </div>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-6 text-slate-400 text-xs">
                  Your cart is empty. Browse the digital menu to order Hyderabadi dishes.
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((c) => (
                    <div key={c.menuItem.id} className="flex items-center justify-between text-xs py-2 border-b border-slate-800/60">
                      <div>
                        <div className="font-bold text-white">{c.menuItem.name}</div>
                        <div className="text-[10px] text-slate-400">{formatINR(c.menuItem.price)} × {c.quantity}</div>
                      </div>
                      <div className="font-extrabold text-amber-400 font-mono">
                        {formatINR(c.menuItem.price * c.quantity)}
                      </div>
                    </div>
                  ))}

                  <div className="pt-2 text-xs space-y-1">
                    <div className="flex justify-between text-slate-400">
                      <span>Subtotal</span>
                      <span>{formatINR(cartSubtotal)}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>GST (5%)</span>
                      <span>{formatINR(cartTax)}</span>
                    </div>
                    <div className="flex justify-between text-white font-extrabold text-sm pt-2 border-t border-slate-800">
                      <span>Total Amount</span>
                      <span className="text-amber-400 font-mono">{formatINR(cartTotal)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handlePlaceOrder}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs shadow-lg shadow-orange-500/20 hover:from-amber-400 hover:to-orange-400 transition-all mt-2"
                  >
                    Send Order to Kitchen KDS
                  </button>
                </div>
              )}
            </div>

            {/* Active Order Real-Time Status Tracker */}
            {activeOrder && (
              <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Live Order Status</span>
                    <h3 className="text-sm font-extrabold text-white">Order {activeOrder.orderNumber} • Table #{activeOrder.tableNumber}</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold border border-amber-500/30 animate-pulse">
                    Status: {activeOrder.status}
                  </span>
                </div>

                {/* Status Progress Pipeline */}
                <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-extrabold py-2">
                  <div className={`p-2 rounded-lg border ${activeOrder.status === 'PLACED' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
                    1. Placed
                  </div>
                  <div className={`p-2 rounded-lg border ${activeOrder.status === 'PREPARING' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
                    2. Kitchen Prep
                  </div>
                  <div className={`p-2 rounded-lg border ${activeOrder.status === 'READY' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
                    3. Ready
                  </div>
                  <div className={`p-2 rounded-lg border ${activeOrder.status === 'SERVED' || activeOrder.status === 'COMPLETED' ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
                    4. Served
                  </div>
                </div>

                <div className="pt-2 flex justify-between items-center text-xs">
                  <span className="text-slate-400">Total Bill: <strong className="text-amber-400 font-mono">{formatINR(activeOrder.total)}</strong></span>
                  <button
                    onClick={() => setShowBillModal(true)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold border border-slate-700 text-xs"
                  >
                    View & Pay Digital Bill
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

      </div>

      {/* DIGITAL RECEIPT & PAYMENT MODAL */}
      {showBillModal && activeOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-2xl p-6 text-white space-y-4 shadow-2xl relative">
            <button onClick={() => setShowBillModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>

            <div className="text-center border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-base">Spice Symphony Digital Bill</h3>
              <p className="text-[10px] text-slate-400">Receipt #{activeOrder.orderNumber} • Table #{activeOrder.tableNumber}</p>
            </div>

            <div className="space-y-2 text-xs">
              {activeOrder.items.map((i, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{i.menuItemName} × {i.quantity}</span>
                  <span className="font-bold font-mono">{formatINR(i.price * i.quantity)}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-slate-800 space-y-1 text-slate-400">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatINR(activeOrder.subtotal)}</span></div>
                <div className="flex justify-between"><span>GST & Service Charge</span><span>{formatINR(activeOrder.tax + activeOrder.serviceCharge)}</span></div>
                <div className="flex justify-between text-white font-extrabold text-sm pt-1 border-t border-slate-800">
                  <span>Total Payable</span>
                  <span className="text-amber-400 font-mono">{formatINR(activeOrder.total)}</span>
                </div>
              </div>
            </div>

            {paymentSuccess ? (
              <div className="p-3 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-center rounded-xl text-xs font-bold">
                ✓ Payment Received via PhonePe / GPay / UPI! Thank you for dining at Spice Symphony.
              </div>
            ) : (
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => setPaymentSuccess(true)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-xs hover:from-emerald-400 hover:to-teal-400"
                >
                  Pay {formatINR(activeOrder.total)} via UPI / GPay / Card
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
