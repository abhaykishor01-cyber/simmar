import React, { useState } from 'react';
import { 
  UtensilsCrossed, 
  Bell, 
  User, 
  Sparkles, 
  Play, 
  ChevronDown, 
  Flame, 
  CheckCircle2, 
  AlertTriangle,
  Zap
} from 'lucide-react';
import { store } from '../lib/store';
import { UserRole, OperationalAlert } from '../types';

interface HeaderProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onOpenAuth: () => void;
  onViewSaasLanding: () => void;
  isSaasLandingOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onRoleChange,
  onOpenAuth,
  onViewSaasLanding,
  isSaasLandingOpen,
}) => {
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [simulationRunning, setSimulationRunning] = useState(false);

  const unreadAlerts = store.alerts.filter((a) => !a.acknowledged);

  const handleSimulate = () => {
    setSimulationRunning(true);
    store.runLiveSimulationCycle();
    setTimeout(() => setSimulationRunning(false), 5000);
  };

  const roleLabels: Record<UserRole, { label: string; bg: string }> = {
    CUSTOMER: { label: 'Customer Experience', bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' },
    WAITER: { label: 'Waiter / Staff POS', bg: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' },
    KITCHEN: { label: 'Kitchen KDS', bg: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' },
    MANAGER: { label: 'Manager Command', bg: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300' },
    OWNER: { label: 'Owner Dashboard', bg: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300' },
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand & SaaS Navigation */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={onViewSaasLanding}
            className="flex items-center space-x-2.5 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg tracking-tight text-white group-hover:text-amber-400 transition-colors">
                  RestroPulse<span className="text-amber-500">OS</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded">
                  VibeAthon Platinum
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Ember & Spice • Modern Indian</p>
            </div>
          </button>

          <button
            onClick={onViewSaasLanding}
            className={`hidden md:inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              isSaasLandingOpen ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
            SaaS Overview
          </button>
        </div>

        {/* Live Simulation Trigger & Role Selector */}
        <div className="flex items-center space-x-3">
          
          {/* Live Simulation Button */}
          <button
            onClick={handleSimulate}
            disabled={simulationRunning}
            className={`hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-950 transition-all ${
              simulationRunning 
                ? 'bg-amber-400 animate-pulse cursor-not-allowed' 
                : 'bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 shadow-md shadow-orange-500/20'
            }`}
            title="Simulates customer order -> kitchen prep -> inventory depletion -> alert cycle in 5s"
          >
            {simulationRunning ? (
              <>
                <Zap className="w-3.5 h-3.5 animate-spin text-slate-950" />
                <span>Simulating Operations...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Simulate Restaurant Activity</span>
              </>
            )}
          </button>

          {/* Quick Role Switcher */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-colors"
            >
              <span className={`w-2 h-2 rounded-full ${
                currentRole === 'CUSTOMER' ? 'bg-emerald-400' : currentRole === 'KITCHEN' ? 'bg-amber-400' : 'bg-indigo-400'
              }`} />
              <span>Role: {roleLabels[currentRole].label}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  Switch Operational Perspective
                </div>
                {(Object.keys(roleLabels) as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      onRoleChange(r);
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-slate-700 transition-colors ${
                      currentRole === r ? 'text-amber-400 bg-slate-750 font-bold' : 'text-slate-200'
                    }`}
                  >
                    <span>{roleLabels[r].label}</span>
                    {currentRole === r && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Alert Center Dropdown */}
          <div className="relative">
            <button
              onClick={() => setAlertsOpen(!alertsOpen)}
              className="relative p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Operational Alert Center"
            >
              <Bell className="w-4 h-4" />
              {unreadAlerts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-extrabold flex items-center justify-center animate-pulse">
                  {unreadAlerts.length}
                </span>
              )}
            </button>

            {alertsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-4 z-50 text-slate-100">
                <div className="flex items-center justify-between mb-3 border-b border-slate-700 pb-2">
                  <div className="flex items-center space-x-2">
                    <Flame className="w-4 h-4 text-amber-400" />
                    <h4 className="text-xs font-bold uppercase tracking-wide">Live Operational Alerts</h4>
                  </div>
                  <span className="text-[10px] bg-slate-700 px-2 py-0.5 rounded text-slate-300">
                    {unreadAlerts.length} Active
                  </span>
                </div>

                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {store.alerts.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">No active operational alerts.</p>
                  ) : (
                    store.alerts.map((alert: OperationalAlert) => (
                      <div
                        key={alert.id}
                        className={`p-2.5 rounded-lg border text-xs ${
                          alert.severity === 'CRITICAL'
                            ? 'bg-rose-950/40 border-rose-800 text-rose-200'
                            : alert.severity === 'WARNING'
                            ? 'bg-amber-950/40 border-amber-800 text-amber-200'
                            : 'bg-slate-900 border-slate-700 text-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <span className="font-bold">{alert.title}</span>
                          <span className="text-[10px] opacity-75">{alert.timestamp}</span>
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

          {/* User Auth Button */}
          <button
            onClick={onOpenAuth}
            className="flex items-center space-x-1.5 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <User className="w-4 h-4 text-amber-400" />
            <span className="hidden lg:inline">{store.user.name}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
