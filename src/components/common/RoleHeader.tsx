import React, { useState } from 'react';
import { 
  UtensilsCrossed, 
  Bell, 
  LogOut, 
  Sparkles, 
  Play, 
  Flame, 
  ShieldCheck, 
  Zap,
  Search,
  Sun,
  Moon
} from 'lucide-react';
import { User, UserRole, OperationalAlert } from '../../types';
import { store } from '../../lib/store';

interface RoleHeaderProps {
  user: User;
  onLogout: () => void;
  onViewSaasLanding?: () => void;
  isSaasLandingOpen?: boolean;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
  onSearchQuery?: (query: string) => void;
}

export const RoleHeader: React.FC<RoleHeaderProps> = ({
  user,
  onLogout,
  onViewSaasLanding,
  isSaasLandingOpen,
  theme = 'dark',
  onToggleTheme,
  onSearchQuery
}) => {
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [search, setSearch] = useState('');

  const unreadAlerts = store.alerts.filter((a) => !a.acknowledged);

  const handleSimulate = () => {
    setSimulating(true);
    store.runLiveSimulationCycle();
    setTimeout(() => setSimulating(false), 3500);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    if (onSearchQuery) onSearchQuery(val);
  };

  const roleStyles: Record<UserRole, { badge: string; label: string }> = {
    OWNER: { badge: 'bg-rose-500/20 text-rose-300 border-rose-500/30', label: 'Owner Executive' },
    MANAGER: { badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30', label: 'General Manager' },
    WAITER: { badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30', label: 'Waiter Staff' },
    KITCHEN: { badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30', label: 'Master Chef KDS' },
    CUSTOMER: { badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30', label: 'Guest Member' },
  };

  const currentRoleStyle = roleStyles[user.role] || roleStyles.CUSTOMER;

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Brand logo & Location info */}
        <div className="flex items-center space-x-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-slate-950 shadow-md shadow-orange-500/20">
            <UtensilsCrossed className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-base tracking-tight text-white">
                Spice Symphony<span className="text-amber-500">OS</span>
              </span>
              <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${currentRoleStyle.badge}`}>
                {user.role}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Banjara Hills • Hyderabad</p>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xs relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={handleSearchChange}
            placeholder="Search orders, dishes, tables..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        {/* Center/Right Actions */}
        <div className="flex items-center space-x-2.5 shrink-0">
          
          {/* Theme Toggle Button */}
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 transition-colors"
              title="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
            </button>
          )}

          {/* Live Activity Simulation Button */}
          <button
            onClick={handleSimulate}
            disabled={simulating}
            className={`hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-950 transition-all ${
              simulating
                ? 'bg-amber-400 animate-pulse cursor-not-allowed'
                : 'bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 shadow-md shadow-orange-500/20'
            }`}
            title="Simulate live customer order and kitchen activity cycle"
          >
            {simulating ? (
              <>
                <Zap className="w-3.5 h-3.5 animate-spin text-slate-950" />
                <span>Simulating...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Simulate Order Rush</span>
              </>
            )}
          </button>

          {/* SaaS Overview Toggle */}
          {onViewSaasLanding && (
            <button
              onClick={onViewSaasLanding}
              className={`hidden lg:inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                isSaasLandingOpen 
                  ? 'bg-amber-500 text-slate-950 border-amber-400' 
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
              <span>Platform Matrix</span>
            </button>
          )}

          {/* Operational Alert Center Dropdown */}
          <div className="relative">
            <button
              onClick={() => setAlertsOpen(!alertsOpen)}
              className="relative p-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 transition-colors"
              title="Live Notification Center"
            >
              <Bell className="w-4 h-4" />
              {unreadAlerts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-black flex items-center justify-center animate-pulse">
                  {unreadAlerts.length}
                </span>
              )}
            </button>

            {alertsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 z-50 text-slate-100">
                <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                  <div className="flex items-center space-x-2">
                    <Flame className="w-4 h-4 text-amber-400" />
                    <h4 className="text-xs font-extrabold uppercase tracking-wide">Live System Notifications</h4>
                  </div>
                  <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded font-bold text-slate-300">
                    {unreadAlerts.length} Active
                  </span>
                </div>

                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {store.alerts.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">No active notifications.</p>
                  ) : (
                    store.alerts.map((alert: OperationalAlert) => (
                      <div
                        key={alert.id}
                        className={`p-2.5 rounded-xl border text-xs ${
                          alert.severity === 'CRITICAL'
                            ? 'bg-rose-950/40 border-rose-800 text-rose-200'
                            : alert.severity === 'WARNING'
                            ? 'bg-amber-950/40 border-amber-800 text-amber-200'
                            : 'bg-slate-950 border-slate-800 text-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between font-bold">
                          <span>{alert.title}</span>
                          <span className="text-[10px] opacity-70">{alert.timestamp}</span>
                        </div>
                        <p className="text-[11px] mt-1 opacity-90 leading-tight">{alert.description}</p>
                        {!alert.acknowledged && (
                          <button
                            onClick={() => store.acknowledgeAlert(alert.id)}
                            className="mt-2 text-[10px] font-bold text-amber-400 hover:underline"
                          >
                            Mark Acknowledged
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Info */}
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-lg object-cover border border-slate-700"
              />
            ) : (
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center font-bold text-xs">
                {user.name.charAt(0)}
              </div>
            )}
            
            <div className="hidden lg:block text-left">
              <div className="text-xs font-extrabold text-white leading-none">{user.name}</div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5">{user.email}</div>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-950/60 hover:text-rose-300 border border-slate-700 hover:border-rose-800 text-slate-300 text-xs font-bold transition-all"
            title="Secure Sign Out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>

        </div>
      </div>
    </header>
  );
};
