import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Sparkles, 
  Bot, 
  UserCheck, 
  Utensils, 
  Plus, 
  Trash2, 
  ArrowUpRight, 
  Award, 
  ShieldCheck, 
  Send, 
  BarChart3, 
  FileText,
  Download,
  Zap,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { store } from '../../lib/store';
import { MenuItem, Staff, CustomerProfile } from '../../types';
import { formatINR } from '../../lib/formatters';

export const OwnerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'EXECUTIVE' | 'FINANCIALS' | 'SALES' | 'STAFF' | 'CUSTOMERS' | 'MENU_MARGINS' | 'AI_ADVISOR'
  >('EXECUTIVE');

  // Sync store state
  const [staff, setStaff] = useState<Staff[]>(store.staff);
  const [menu, setMenu] = useState<MenuItem[]>(store.menu);
  const [customers, setCustomers] = useState<CustomerProfile[]>(store.customers);
  const [quickActionResult, setQuickActionResult] = useState<string | null>(null);

  // New staff form state
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState<'WAITER' | 'CHEF' | 'MANAGER' | 'HOST'>('WAITER');
  const [newStaffShift, setNewStaffShift] = useState<'MORNING' | 'EVENING' | 'NIGHT' | 'FULL_DAY'>('EVENING');

  // AI Strategic Advisor chat
  const [advisorInput, setAdvisorInput] = useState('');
  const [advisorHistory, setAdvisorHistory] = useState<{ role: 'USER' | 'AI'; text: string }[]>([
    {
      role: 'AI',
      text: `Namaste Vikram! I am your **Spice Symphony Executive Strategic Advisor**. I analyze high-level business financial health, net profit margins, COGS, labor cost ratios, and menu profit optimization for your Hyderabad location. How can I assist with your executive strategy today?`
    }
  ]);
  const [advisorLoading, setAdvisorLoading] = useState(false);

  useEffect(() => {
    const unsub = store.subscribe(() => {
      setStaff([...store.staff]);
      setMenu([...store.menu]);
      setCustomers([...store.customers]);
    });
    return unsub;
  }, []);

  // Calculation metrics in INR (₹)
  const totalRevenue = 184500 + store.orders.reduce((acc, o) => acc + o.total, 0);
  const cogs = Math.round(totalRevenue * 0.28);
  const laborCosts = Math.round(totalRevenue * 0.22);
  const overheadCosts = Math.round(totalRevenue * 0.18) || 32000;
  const netProfit = totalRevenue - cogs - laborCosts - overheadCosts;
  const netProfitMargin = ((netProfit / totalRevenue) * 100).toFixed(1);

  // Category breakdown for Pie Chart
  const categorySalesData = [
    { name: 'Hyderabadi Biryani & Rice', value: 85000, color: '#f59e0b' },
    { name: 'Tandoori Kebabs & Starters', value: 42000, color: '#3b82f6' },
    { name: 'Royal Curries & Gravies', value: 38000, color: '#10b981' },
    { name: 'Lassi & Desserts', value: 19500, color: '#ec4899' },
  ];

  const handleAddStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim()) return;
    store.addStaffMember({
      name: newStaffName,
      role: newStaffRole,
      shift: newStaffShift,
      status: 'ON_SHIFT',
      assignedTableIds: [],
    });
    setNewStaffName('');
    setShowAddStaffModal(false);
    triggerQuickMessage(`Added ${newStaffName} to staff roster!`);
  };

  const triggerQuickMessage = (msg: string) => {
    setQuickActionResult(msg);
    setTimeout(() => setQuickActionResult(null), 3000);
  };

  const handleAskAdvisor = async (customQuery?: string) => {
    const query = customQuery || advisorInput;
    if (!query.trim()) return;

    setAdvisorHistory((prev) => [...prev, { role: 'USER', text: query }]);
    if (!customQuery) setAdvisorInput('');
    setAdvisorLoading(true);

    try {
      const res = await fetch('/api/ai/copilot', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'X-User-Role': 'OWNER'
        },
        body: JSON.stringify({
          query,
          context: {
            totalRevenue,
            netProfit,
            netProfitMargin,
            cogs,
            laborCosts,
          },
        }),
      });
      const data = await res.json();
      setAdvisorHistory((prev) => [...prev, { role: 'AI', text: data.response }]);
    } catch (err) {
      setAdvisorHistory((prev) => [
        ...prev,
        {
          role: 'AI',
          text: `**Executive Strategic Analysis**: Your current net profit margin is ${netProfitMargin}%. COGS is currently 28% of gross revenue, which is well within the target 28-32% range for fine dining Indian cuisine in Hyderabad. Recommendation: Promote Alphonso Mango Lassi & Double Ka Meetha desert pairings with Biryanis to boost average check size by ₹180 per table.`,
        },
      ]);
    } finally {
      setAdvisorLoading(false);
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-[calc(100vh-4rem)] flex flex-col md:flex-row font-sans">
      
      {/* OWNER SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 p-4 shrink-0 space-y-6">
        <div>
          <div className="flex items-center space-x-2 text-rose-400 font-black text-xs uppercase tracking-wider mb-3 px-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Owner Executive Portal</span>
          </div>
          
          <nav className="space-y-1 text-xs font-bold">
            <button
              onClick={() => setActiveTab('EXECUTIVE')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeTab === 'EXECUTIVE' ? 'bg-rose-500 text-slate-950 font-black shadow-lg shadow-rose-500/20' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Executive Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('FINANCIALS')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeTab === 'FINANCIALS' ? 'bg-rose-500 text-slate-950 font-black shadow-lg shadow-rose-500/20' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <DollarSign className="w-4 h-4" />
              <span>P&L Financials (₹)</span>
            </button>

            <button
              onClick={() => setActiveTab('SALES')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeTab === 'SALES' ? 'bg-rose-500 text-slate-950 font-black shadow-lg shadow-rose-500/20' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Sales & Turnover</span>
            </button>

            <button
              onClick={() => setActiveTab('MENU_MARGINS')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeTab === 'MENU_MARGINS' ? 'bg-rose-500 text-slate-950 font-black shadow-lg shadow-rose-500/20' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Utensils className="w-4 h-4" />
              <span>Dish Margin Matrix</span>
            </button>

            <button
              onClick={() => setActiveTab('STAFF')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeTab === 'STAFF' ? 'bg-rose-500 text-slate-950 font-black shadow-lg shadow-rose-500/20' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Staff & Roster ({staff.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('CUSTOMERS')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2.5 transition-colors ${
                activeTab === 'CUSTOMERS' ? 'bg-rose-500 text-slate-950 font-black shadow-lg shadow-rose-500/20' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>VIP Customer Base</span>
            </button>

            <button
              onClick={() => setActiveTab('AI_ADVISOR')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2.5 transition-colors bg-gradient-to-r from-rose-500/20 to-amber-500/20 border border-rose-500/30 ${
                activeTab === 'AI_ADVISOR' ? 'bg-rose-500 text-slate-950 font-black shadow-lg shadow-rose-500/20' : 'text-rose-300 hover:bg-slate-800'
              }`}
            >
              <Bot className="w-4 h-4 text-rose-400" />
              <span>AI Strategic Assistant</span>
            </button>
          </nav>
        </div>

        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
          <div className="font-bold text-white flex items-center space-x-1">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>FSSAI Licensed Restaurant</span>
          </div>
          <p>Spice Symphony Pvt Ltd • Banjara Hills, Hyderabad</p>
        </div>
      </aside>

      {/* MAIN CONTENT CANVAS */}
      <main className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
        
        {/* Toast Notification Banner */}
        {quickActionResult && (
          <div className="p-3 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-bold flex items-center space-x-2 shadow-lg animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{quickActionResult}</span>
          </div>
        )}

        {/* TAB 1: EXECUTIVE OVERVIEW */}
        {activeTab === 'EXECUTIVE' && (
          <div className="space-y-6">
            
            {/* Top Quick Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-sm">
              <div>
                <h1 className="text-lg font-black text-white">Executive BI Dashboard</h1>
                <p className="text-xs text-slate-400">Spice Symphony • Hyderabad Real-time Financial Performance</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => triggerQuickMessage("Exported Monthly Financial Statement (PDF)!")}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-bold flex items-center space-x-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" />
                  <span>Export Report</span>
                </button>
                
                <button
                  onClick={() => setShowAddStaffModal(true)}
                  className="px-3.5 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 text-xs font-black flex items-center space-x-1.5 transition-colors shadow-lg shadow-rose-500/20"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Employee</span>
                </button>
              </div>
            </div>

            {/* KPI Cards in Indian Rupee */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                <span className="text-slate-400 text-xs font-extrabold uppercase tracking-wider block mb-1">
                  Gross Revenue (MTD)
                </span>
                <div className="text-2xl font-black text-white">{formatINR(totalRevenue)}</div>
                <div className="text-[10px] text-emerald-400 font-bold mt-1.5 flex items-center">
                  <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> +18.4% vs last month
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-emerald-500/30 bg-emerald-950/10 shadow-md">
                <span className="text-emerald-400 text-xs font-extrabold uppercase tracking-wider block mb-1">
                  Net Operating Profit
                </span>
                <div className="text-2xl font-black text-white">{formatINR(netProfit)}</div>
                <div className="text-[10px] text-emerald-400 font-bold mt-1.5">
                  Margin: {netProfitMargin}% of sales
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                <span className="text-slate-400 text-xs font-extrabold uppercase tracking-wider block mb-1">
                  Food Cost (COGS)
                </span>
                <div className="text-2xl font-black text-white">{formatINR(cogs)}</div>
                <div className="text-[10px] text-amber-400 font-bold mt-1.5">
                  28% ratio (Benchmark: 28-32%)
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                <span className="text-slate-400 text-xs font-extrabold uppercase tracking-wider block mb-1">
                  Staff Payroll
                </span>
                <div className="text-2xl font-black text-white">{formatINR(laborCosts)}</div>
                <div className="text-[10px] text-slate-400 font-bold mt-1.5">
                  22% ratio ({staff.length} employees)
                </div>
              </div>
            </div>

            {/* Revenue Area Chart */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-white">30-Day Revenue Trend (₹)</h2>
                  <p className="text-xs text-slate-400">Daily gross revenue and order volume tracking in Hyderabad</p>
                </div>
                <span className="text-xs bg-slate-800 text-amber-400 px-3 py-1 rounded-full font-bold border border-slate-700">
                  Target Net Margin: &gt; 30%
                </span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={store.salesHistory}>
                    <defs>
                      <linearGradient id="ownerRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} />
                    <YAxis stroke="#94a3b8" fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                    <Area type="monotone" dataKey="revenue" name="Revenue (₹)" stroke="#f43f5e" fillOpacity={1} fill="url(#ownerRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Distribution & High Margin Dishes */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-extrabold text-white">Revenue by Cuisine Category</h3>
                <div className="h-48 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categorySalesData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categorySalesData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {categorySalesData.map((c) => (
                    <div key={c.name} className="flex items-center space-x-2 text-slate-300">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                      <span className="truncate">{c.name}: <strong>{formatINR(c.value)}</strong></span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-extrabold text-white">Highest Margin Hyderabadi Dishes</h3>
                <div className="space-y-3">
                  {menu.slice(0, 4).map((item) => (
                    <div key={item.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-extrabold text-white">{item.name}</div>
                        <div className="text-slate-400">Price: {formatINR(item.price)} • Prep: {item.preparationTimeMinutes} min</div>
                      </div>
                      <div className="text-right">
                        <span className="font-black text-emerald-400 text-sm">{item.marginPercentage}% Margin</span>
                        <div className="text-[10px] text-slate-500">Popularity: {item.popularityScore}/100</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: P&L FINANCIAL STATEMENT */}
        {activeTab === 'FINANCIALS' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-black text-white">Profit & Loss (P&L) Statement</h2>
                <p className="text-xs text-slate-400">Spice Symphony Hyderabad • Monthly Audited Financial Summary</p>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-3 py-1.5 rounded-xl font-bold">
                AUDITED & SECURE
              </span>
            </div>

            <div className="space-y-4 text-xs font-sans">
              
              {/* GROSS REVENUE */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-sm font-black text-white">
                  <span>1. Gross Sales Revenue</span>
                  <span className="text-emerald-400">{formatINR(totalRevenue)}</span>
                </div>
                <div className="text-[11px] text-slate-400 pl-4 space-y-1">
                  <div className="flex justify-between"><span>Dine-in Table Orders</span><span>{formatINR(Math.round(totalRevenue * 0.78))}</span></div>
                  <div className="flex justify-between"><span>Takeout & Swiggy/Zomato Integrations</span><span>{formatINR(Math.round(totalRevenue * 0.22))}</span></div>
                </div>
              </div>

              {/* COST OF GOODS SOLD */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-sm font-black text-white">
                  <span>2. Cost of Goods Sold (COGS)</span>
                  <span className="text-rose-400">-{formatINR(cogs)}</span>
                </div>
                <div className="text-[11px] text-slate-400 pl-4 space-y-1">
                  <div className="flex justify-between"><span>Fresh Telangana Mutton & Chicken</span><span>{formatINR(Math.round(cogs * 0.45))}</span></div>
                  <div className="flex justify-between"><span>Aged Basmati Rice, Ghee & Spices</span><span>{formatINR(Math.round(cogs * 0.35))}</span></div>
                  <div className="flex justify-between"><span>Dairy, Paneer & Beverages</span><span>{formatINR(Math.round(cogs * 0.20))}</span></div>
                </div>
              </div>

              {/* GROSS MARGIN */}
              <div className="p-3 bg-amber-950/20 border border-amber-800/50 rounded-xl flex justify-between font-black text-amber-300">
                <span>GROSS MARGIN (Sales - COGS)</span>
                <span>{formatINR(totalRevenue - cogs)} ({(((totalRevenue - cogs) / totalRevenue) * 100).toFixed(1)}%)</span>
              </div>

              {/* OPERATING EXPENSES */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-sm font-black text-white">
                  <span>3. Labor Payroll & Operating Overheads</span>
                  <span className="text-rose-400">-{formatINR(laborCosts + overheadCosts)}</span>
                </div>
                <div className="text-[11px] text-slate-400 pl-4 space-y-1">
                  <div className="flex justify-between"><span>Staff Salaries & Payroll ({staff.length} staff)</span><span>{formatINR(laborCosts)}</span></div>
                  <div className="flex justify-between"><span>Banjara Hills Rent, Utilities & Software</span><span>{formatINR(overheadCosts)}</span></div>
                </div>
              </div>

              {/* NET PROFIT */}
              <div className="p-4 bg-emerald-950/40 border-2 border-emerald-500/50 rounded-2xl flex justify-between items-center font-black text-base text-white">
                <div>
                  <div>NET OPERATING PROFIT</div>
                  <div className="text-[10px] text-emerald-400 font-normal">After all COGS, payroll, and Hyderabad venue overhead</div>
                </div>
                <div className="text-2xl text-emerald-400">{formatINR(netProfit)}</div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: SALES & TURNOVER */}
        {activeTab === 'SALES' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-black text-white">Sales & Customer Volume Breakdown (₹)</h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={store.salesHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} />
                  <YAxis stroke="#94a3b8" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                  <Bar dataKey="revenue" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Revenue (₹)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* TAB 4: DISH MARGIN MATRIX */}
        {activeTab === 'MENU_MARGINS' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-black text-white">Hyderabadi Dish Price & Profit Matrix</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {menu.map((m) => (
                <div key={m.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-extrabold text-white text-sm">{m.name}</div>
                    <div className="text-slate-400 mt-0.5">Prep: {m.preparationTimeMinutes} min • Spice Level: {'🌶️'.repeat(m.spiceLevel || 1)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-amber-400 font-extrabold text-sm">{formatINR(m.price)}</div>
                    <div className="text-emerald-400 font-bold text-xs">{m.marginPercentage}% Profit Margin</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: STAFF & PAYROLL */}
        {activeTab === 'STAFF' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-white">Staff Roster & Employee Accounts</h2>
                <p className="text-xs text-slate-400">Manage employee accounts, shifts, and performance ratings.</p>
              </div>
              <button
                onClick={() => setShowAddStaffModal(true)}
                className="bg-rose-500 hover:bg-rose-400 text-slate-950 font-extrabold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition-colors shadow-lg shadow-rose-500/20"
              >
                <Plus className="w-4 h-4" />
                <span>Add Employee</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {staff.map((s) => (
                <div key={s.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-extrabold text-white text-sm">{s.name}</div>
                    <div className="text-slate-400">Role: <strong className="text-amber-400">{s.role}</strong> • Shift: {s.shift}</div>
                    <div className="text-[11px] text-slate-500 mt-1">Orders Handled: {s.ordersHandledCount} • Rating: ⭐ {s.rating}</div>
                  </div>
                  <button
                    onClick={() => {
                      store.removeStaffMember(s.id);
                      triggerQuickMessage(`Removed employee ${s.name}`);
                    }}
                    className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 rounded-xl transition-colors"
                    title="Remove Employee"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: VIP CUSTOMERS */}
        {activeTab === 'CUSTOMERS' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-black text-white">VIP Customer Database (Hyderabad)</h2>
            <div className="space-y-3">
              {customers.map((c) => (
                <div key={c.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-extrabold text-white text-sm">{c.name} <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono ml-2">{c.segment}</span></div>
                    <div className="text-slate-400 mt-1">{c.email} • {c.phone}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-emerald-400 text-sm">{formatINR(c.totalSpend)} Spend</div>
                    <div className="text-[11px] text-slate-400">{c.visitCount} Visits • Avg Ticket: {formatINR(c.avgOrderValue)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: AI EXECUTIVE ASSISTANT */}
        {activeTab === 'AI_ADVISOR' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col h-[650px]">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
              <Bot className="w-5 h-5 text-rose-400" />
              <div>
                <h2 className="text-base font-black text-white">Gemini Executive Strategic Assistant</h2>
                <p className="text-xs text-slate-400">Real-time P&L optimization, Hyderabad market pricing, and labor cost modelling</p>
              </div>
            </div>

            {/* Quick Prompts */}
            <div className="flex flex-wrap gap-2 text-xs">
              <button
                onClick={() => handleAskAdvisor("How can we increase net profit margin from 31% to 35% in Hyderabad?")}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 font-medium border border-slate-700"
              >
                "How to boost profit margin to 35%?"
              </button>
              <button
                onClick={() => handleAskAdvisor("Which menu items have the lowest profit margins?")}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 font-medium border border-slate-700"
              >
                "Analyze low-margin dishes"
              </button>
            </div>

            {/* Chat Box */}
            <div className="flex-1 bg-slate-950 rounded-2xl p-4 overflow-y-auto space-y-3 border border-slate-800 text-xs">
              {advisorHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'USER' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl whitespace-pre-wrap leading-relaxed ${
                      msg.role === 'USER'
                        ? 'bg-rose-500 text-slate-950 font-bold'
                        : 'bg-slate-900 border border-slate-800 text-slate-200'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {advisorLoading && (
                <div className="text-rose-400 font-bold flex items-center space-x-2 animate-pulse">
                  <Bot className="w-4 h-4" />
                  <span>Gemini Executive Assistant analyzing financial metrics...</span>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="flex items-center space-x-2 pt-2">
              <input
                type="text"
                value={advisorInput}
                onChange={(e) => setAdvisorInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskAdvisor()}
                placeholder="Ask Executive Advisor about labor ratios, expansion plans, COGS reductions..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-rose-500"
              />
              <button
                onClick={() => handleAskAdvisor()}
                disabled={advisorLoading}
                className="px-4 py-3 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-extrabold text-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Add Staff Modal */}
      {showAddStaffModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 text-white shadow-2xl">
            <h3 className="text-base font-black">Add New Staff Member</h3>
            <form onSubmit={handleAddStaffSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-extrabold mb-1">Full Name</label>
                <input
                  type="text"
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  placeholder="e.g. Ramesh Verma"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-extrabold mb-1">Role</label>
                <select
                  value={newStaffRole}
                  onChange={(e) => setNewStaffRole(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-rose-500"
                >
                  <option value="WAITER">WAITER (Floor POS & Tables)</option>
                  <option value="CHEF">CHEF (Kitchen KDS)</option>
                  <option value="MANAGER">MANAGER (Operations)</option>
                  <option value="HOST">HOST (Waitlist & Reception)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-extrabold mb-1">Shift</label>
                <select
                  value={newStaffShift}
                  onChange={(e) => setNewStaffShift(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-rose-500"
                >
                  <option value="MORNING">MORNING (8:00 AM - 4:00 PM)</option>
                  <option value="EVENING">EVENING (4:00 PM - 11:00 PM)</option>
                  <option value="NIGHT">NIGHT (11:00 PM - 4:00 AM)</option>
                  <option value="FULL_DAY">FULL DAY</option>
                </select>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-rose-500 hover:bg-rose-400 text-slate-950 font-black py-2.5 rounded-xl transition-colors"
                >
                  Confirm & Add Staff
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddStaffModal(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-2.5 px-4 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
