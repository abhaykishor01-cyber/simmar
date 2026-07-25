import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ChefHat, 
  Users, 
  Utensils, 
  Boxes, 
  UserCheck, 
  TrendingUp, 
  Bot, 
  Sparkles, 
  Send, 
  Zap, 
  HeartPulse, 
  ArrowUpRight,
  Plus,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Building2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { store } from '../../lib/store';
import { MenuItem, InventoryItem, Table, Order } from '../../types';
import { formatINR } from '../../lib/formatters';

export const ManagerDashboard: React.FC = () => {
  const [activeSection, setActiveSection] = useState<
    'OVERVIEW' | 'ORDERS' | 'TABLES' | 'INVENTORY' | 'MENU' | 'STAFF' | 'ANALYTICS' | 'FORECAST' | 'AI_COPILOT'
  >('OVERVIEW');

  // Copilot Chat state
  const [copilotInput, setCopilotInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'USER' | 'AI'; text: string }[]>([
    {
      role: 'AI',
      text: `Namaste Ananya! I am your **Spice Symphony Gemini AI Operations Copilot**. I monitor kitchen order queues, inventory levels, table turn velocity, and floor staff shifts in Banjara Hills. How can I assist your manager command center today?`
    }
  ]);
  const [copilotLoading, setCopilotLoading] = useState(false);
  const [managerNotice, setManagerNotice] = useState<string | null>(null);

  // Live state synchronization
  const [menu, setMenu] = useState<MenuItem[]>(store.menu);
  const [inventory, setInventory] = useState<InventoryItem[]>(store.inventory);
  const [orders, setOrders] = useState<Order[]>(store.orders);
  const [tables, setTables] = useState<Table[]>(store.tables);

  useEffect(() => {
    const unsub = store.subscribe(() => {
      setMenu([...store.menu]);
      setInventory([...store.inventory]);
      setOrders([...store.orders]);
      setTables([...store.tables]);
    });
    return unsub;
  }, []);

  const todayRevenue = orders.reduce((acc, o) => acc + o.total, 0) + 184500;
  const activeOrdersCount = orders.filter((o) => o.status !== 'COMPLETED' && o.status !== 'CANCELLED').length;
  const criticalStockCount = inventory.filter((i) => i.status === 'CRITICAL' || i.status === 'LOW_STOCK').length;

  const triggerNotice = (msg: string) => {
    setManagerNotice(msg);
    setTimeout(() => setManagerNotice(null), 3000);
  };

  const handleAskCopilot = async (customQuery?: string) => {
    const query = customQuery || copilotInput;
    if (!query.trim()) return;

    setChatHistory((prev) => [...prev, { role: 'USER', text: query }]);
    if (!customQuery) setCopilotInput('');
    setCopilotLoading(true);

    try {
      const res = await fetch('/api/ai/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-User-Role': 'MANAGER' },
        body: JSON.stringify({
          query,
          context: {
            todayRevenue,
            activeOrdersCount,
            inventory: store.inventory,
            menu: store.menu,
          },
        }),
      });

      const data = await res.json();
      setChatHistory((prev) => [...prev, { role: 'AI', text: data.response }]);
    } catch (err) {
      setChatHistory((prev) => [
        ...prev,
        {
          role: 'AI',
          text: `**Operations Intelligence**: Current kitchen prep times average 16.4 minutes. Mutton stock is at 8.5 kg and requires reordering before evening Dum Biryani rush.`,
        },
      ]);
    } finally {
      setCopilotLoading(false);
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-[calc(100vh-4rem)] flex flex-col md:flex-row font-sans">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 p-4 shrink-0 space-y-6">
        <div>
          <div className="flex items-center space-x-2 text-purple-400 font-extrabold text-xs uppercase tracking-wider mb-2 px-3">
            <Building2 className="w-4 h-4" />
            <span>General Manager Command</span>
          </div>

          <nav className="space-y-1 text-xs font-bold">
            <button
              onClick={() => setActiveSection('OVERVIEW')}
              className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeSection === 'OVERVIEW' ? 'bg-purple-500 text-slate-950 font-black shadow-md' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Operations Command</span>
            </button>

            <button
              onClick={() => setActiveSection('ORDERS')}
              className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeSection === 'ORDERS' ? 'bg-purple-500 text-slate-950 font-black shadow-md' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Live Orders ({activeOrdersCount})</span>
            </button>

            <button
              onClick={() => setActiveSection('TABLES')}
              className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeSection === 'TABLES' ? 'bg-purple-500 text-slate-950 font-black shadow-md' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Floor Table Map</span>
            </button>
          </nav>
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 block mb-2 px-3">
            Inventory & Overrides
          </span>
          <nav className="space-y-1 text-xs font-bold">
            <button
              onClick={() => setActiveSection('INVENTORY')}
              className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeSection === 'INVENTORY' ? 'bg-purple-500 text-slate-950 font-black shadow-md' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Boxes className="w-4 h-4" />
              <span>Stock & Restock ({criticalStockCount})</span>
            </button>

            <button
              onClick={() => setActiveSection('MENU')}
              className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeSection === 'MENU' ? 'bg-purple-500 text-slate-950 font-black shadow-md' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Utensils className="w-4 h-4" />
              <span>Menu & Live Overrides</span>
            </button>

            <button
              onClick={() => setActiveSection('STAFF')}
              className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeSection === 'STAFF' ? 'bg-purple-500 text-slate-950 font-black shadow-md' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Staff Shifts & Roster</span>
            </button>
          </nav>
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 block mb-2 px-3">
            Analytics & AI
          </span>
          <nav className="space-y-1 text-xs font-bold">
            <button
              onClick={() => setActiveSection('ANALYTICS')}
              className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeSection === 'ANALYTICS' ? 'bg-purple-500 text-slate-950 font-black shadow-md' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Sales Trends (₹)</span>
            </button>

            <button
              onClick={() => setActiveSection('FORECAST')}
              className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeSection === 'FORECAST' ? 'bg-purple-500 text-slate-950 font-black shadow-md' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Dinner Rush Forecast</span>
            </button>

            <button
              onClick={() => setActiveSection('AI_COPILOT')}
              className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2.5 transition-colors bg-gradient-to-r from-purple-500/20 to-amber-500/20 border border-purple-500/30 ${
                activeSection === 'AI_COPILOT' ? 'bg-purple-500 text-slate-950 font-black shadow-md' : 'text-purple-300 hover:bg-slate-800'
              }`}
            >
              <Bot className="w-4 h-4 text-purple-400" />
              <span>Gemini AI Copilot</span>
            </button>
          </nav>
        </div>
      </aside>

      {/* MAIN DASHBOARD CANVAS */}
      <main className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
        
        {/* Banner Alert */}
        {managerNotice && (
          <div className="p-3 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-bold flex items-center space-x-2 shadow-lg">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{managerNotice}</span>
          </div>
        )}

        {/* VIEW 1: OVERVIEW & COMMAND CENTER */}
        {activeSection === 'OVERVIEW' && (
          <div className="space-y-6">
            
            {/* Top KPI Cards in INR */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                  <span>Today's Sales</span>
                  <span className="text-emerald-400 font-extrabold">INR</span>
                </div>
                <div className="text-2xl font-black text-white mt-1">{formatINR(todayRevenue)}</div>
                <div className="text-[10px] text-emerald-400 font-bold mt-1 flex items-center">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" /> +14.2% vs yesterday
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                  <span>Active Kitchen Orders</span>
                  <ChefHat className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-black text-white mt-1">{activeOrdersCount} Orders</div>
                <div className="text-[10px] text-amber-400 font-bold mt-1">Avg Prep: 16.4 min</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                  <span>Banjara Hills Occupancy</span>
                  <Users className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-black text-white mt-1">82%</div>
                <div className="text-[10px] text-slate-400 font-bold mt-1">10 / 12 Tables Seated</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-purple-500/30 bg-purple-950/10">
                <div className="flex items-center justify-between text-purple-300 text-xs font-bold">
                  <span>Operational Health</span>
                  <HeartPulse className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-black text-white mt-1">92 / 100</div>
                <div className="text-[10px] text-purple-300 font-bold mt-1">Optimal Floor Velocity</div>
              </div>
            </div>

            {/* WHAT NEEDS ATTENTION PANEL */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center space-x-2 text-amber-400 font-extrabold text-xs uppercase tracking-wide">
                <Sparkles className="w-4 h-4" />
                <span>Manager Operational Alert Center</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-800/80 text-xs">
                  <div className="font-extrabold text-rose-300">1. Telangana Mutton Stock Low</div>
                  <p className="text-[11px] text-slate-300 mt-1">8.5 kg remaining. High risk of evening Biryani stockout.</p>
                  <button onClick={() => setActiveSection('INVENTORY')} className="mt-2 text-[10px] font-bold text-amber-400 hover:underline">
                    Trigger Urgent Restock →
                  </button>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/80 text-xs">
                  <div className="font-extrabold text-amber-300">2. Dum Biryani Prep Delay</div>
                  <p className="text-[11px] text-slate-300 mt-1">Order #1025 claypot in PREPARING for 20 min.</p>
                  <button onClick={() => setActiveSection('ORDERS')} className="mt-2 text-[10px] font-bold text-amber-400 hover:underline">
                    Inspect Kitchen Queue →
                  </button>
                </div>

                <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-800/80 text-xs">
                  <div className="font-extrabold text-purple-300">3. Weekend Dinner Rush</div>
                  <p className="text-[11px] text-slate-300 mt-1">Projected +32% dinner reservations tonight in Banjara Hills.</p>
                  <button onClick={() => setActiveSection('FORECAST')} className="mt-2 text-[10px] font-bold text-purple-300 hover:underline">
                    View Shift Roster →
                  </button>
                </div>
              </div>
            </div>

            {/* LIVE FLOOR DIGITAL TWIN */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-white">Banjara Hills Restaurant Layout</h3>
                  <p className="text-[11px] text-slate-400">Courtyard, Terrace Garden & VIP Dining real-time table statuses</p>
                </div>
                <span className="text-[10px] bg-slate-800 text-emerald-400 px-2.5 py-1 rounded font-bold border border-slate-700">
                  🟢 Live Table Sensor Network
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 p-4 bg-slate-950 rounded-xl border border-slate-800">
                {tables.map((t) => (
                  <div
                    key={t.id}
                    className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${
                      t.status === 'OCCUPIED'
                        ? 'bg-amber-950/50 border-amber-500/70 text-amber-300'
                        : t.status === 'RESERVED'
                        ? 'bg-purple-950/50 border-purple-500/70 text-purple-300'
                        : t.status === 'WAITING'
                        ? 'bg-blue-950/50 border-blue-500/70 text-blue-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <div className="text-sm font-black">Table #{t.tableNumber}</div>
                    <div className="text-[10px] opacity-80 mt-1">{t.status}</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">{t.section}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* VIEW 2: LIVE ORDERS MANAGEMENT */}
        {activeSection === 'ORDERS' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-extrabold text-white">Live Orders Management Pipeline</h2>
            <div className="space-y-3">
              {orders.map((ord) => (
                <div key={ord.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-extrabold text-white text-sm">{ord.orderNumber} • Table #{ord.tableNumber}</div>
                    <div className="text-slate-400">{ord.customerName} • {ord.items.length} items • {formatINR(ord.total)}</div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-extrabold text-[10px] border border-purple-500/30">
                    {ord.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: INVENTORY MANAGEMENT */}
        {activeSection === 'INVENTORY' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-white">Inventory Stock & Reorders</h2>
                <p className="text-xs text-slate-400">Automated stock deductions when kitchen prepares orders</p>
              </div>
            </div>

            <div className="space-y-3">
              {inventory.map((inv) => (
                <div key={inv.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white text-sm">{inv.name}</div>
                    <div className="text-slate-400">Supplier: {inv.supplier} • Cost: {formatINR(inv.costPerUnit)} / {inv.unit}</div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="font-black text-amber-400 text-sm">{inv.currentStock} {inv.unit}</div>
                      <div className="text-[10px] text-slate-500">Min Threshold: {inv.minReorderLevel} {inv.unit}</div>
                    </div>
                    <button
                      onClick={() => {
                        store.updateInventoryStock(inv.id, inv.currentStock + 10);
                        triggerNotice(`Restocked +10 ${inv.unit} of ${inv.name}`);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-purple-500 text-slate-950 font-bold text-xs hover:bg-purple-400"
                    >
                      + Restock 10 {inv.unit}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 4: MENU OVERRIDES */}
        {activeSection === 'MENU' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-extrabold text-white">Digital Menu & Live Stock Overrides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {menu.map((m) => (
                <div key={m.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white text-sm">{m.name}</div>
                    <div className="text-amber-400 font-extrabold">{formatINR(m.price)}</div>
                  </div>
                  <select
                    value={m.availability}
                    onChange={(e) => {
                      store.updateMenuItemAvailability(m.id, e.target.value as any);
                      triggerNotice(`Updated availability for ${m.name}`);
                    }}
                    className="bg-slate-900 border border-slate-800 text-white rounded-lg px-2 py-1 text-xs font-bold"
                  >
                    <option value="AVAILABLE">AVAILABLE</option>
                    <option value="LOW_STOCK">LOW STOCK</option>
                    <option value="LIMITED">LIMITED</option>
                    <option value="UNAVAILABLE">UNAVAILABLE</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 5: STAFF SHIFTS */}
        {activeSection === 'STAFF' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-extrabold text-white">Staff Roster & Shift Schedules</h2>
            <div className="space-y-3">
              {store.staff.map((s) => (
                <div key={s.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white text-sm">{s.name} ({s.role})</div>
                    <div className="text-slate-400">Shift: {s.shift} • Orders Handled: {s.ordersHandledCount}</div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-amber-400">Rating: ⭐ {s.rating}</span>
                    <span className="block text-[10px] text-emerald-400 font-bold mt-1">{s.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 6: ANALYTICS */}
        {activeSection === 'ANALYTICS' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-extrabold text-white">30-Day Sales Trend (₹)</h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={store.salesHistory}>
                  <defs>
                    <linearGradient id="colorRevM" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} />
                  <YAxis stroke="#94a3b8" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                  <Area type="monotone" dataKey="revenue" stroke="#a855f7" fillOpacity={1} fill="url(#colorRevM)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* VIEW 7: FORECAST */}
        {activeSection === 'FORECAST' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-extrabold text-white">Dinner Rush Demand Forecasting</h2>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-2">
              <div className="font-bold text-purple-300">{store.forecast.period}</div>
              <p className="text-slate-300">Expected Guests: <strong>{store.forecast.expectedOrdersMin} – {store.forecast.expectedOrdersMax} guests</strong></p>
              <p className="text-slate-300">Peak Window: <strong>{store.forecast.peakHours}</strong></p>
              <div className="p-3 bg-purple-950/40 border border-purple-800/80 rounded-lg text-purple-200 mt-2">
                <strong>Shift Recommendation:</strong> {store.forecast.staffingRecommendation}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 8: GEMINI AI COPILOT */}
        {activeSection === 'AI_COPILOT' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col h-[650px]">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
              <Bot className="w-5 h-5 text-purple-400" />
              <div>
                <h2 className="text-base font-extrabold text-white">Gemini AI Operations Copilot</h2>
                <p className="text-xs text-slate-400">Natural language assistant over Hyderabad store operations</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <button
                onClick={() => handleAskCopilot("Which dishes are selling fastest today?")}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 font-medium"
              >
                "Top selling dishes today?"
              </button>
              <button
                onClick={() => handleAskCopilot("What ingredients will run out before 5 PM?")}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 font-medium"
              >
                "Stockout risk before 5 PM?"
              </button>
            </div>

            <div className="flex-1 bg-slate-950 rounded-xl p-4 overflow-y-auto space-y-3 border border-slate-800 text-xs">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'USER' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl whitespace-pre-wrap leading-relaxed ${
                      msg.role === 'USER'
                        ? 'bg-purple-500 text-slate-950 font-bold'
                        : 'bg-slate-900 border border-slate-800 text-slate-200'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {copilotLoading && (
                <div className="text-purple-400 font-bold flex items-center space-x-2 animate-pulse">
                  <Bot className="w-4 h-4" />
                  <span>Gemini is analyzing operational state...</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <input
                type="text"
                value={copilotInput}
                onChange={(e) => setCopilotInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskCopilot()}
                placeholder="Ask Gemini AI Copilot about floor tables, biryani stocks, shift rosters..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={() => handleAskCopilot()}
                disabled={copilotLoading}
                className="px-4 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </main>

    </div>
  );
};
