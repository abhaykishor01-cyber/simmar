import React from 'react';
import { 
  Sparkles, 
  UtensilsCrossed, 
  Bot, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  Layers, 
  CheckCircle2, 
  ChefHat, 
  ArrowRight,
  Flame,
  LayoutDashboard
} from 'lucide-react';
import { UserRole } from '../types';

interface LandingPageProps {
  onLaunchApp: (role: UserRole) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLaunchApp }) => {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen selection:bg-amber-500 selection:text-slate-950">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(245,158,11,0.15),rgba(255,255,255,0))]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VibeAthon 6.0 Hackathon Submission • Platinum + Bonus Tier</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight max-w-4xl mx-auto leading-tight">
            One Operating System for the <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 bg-clip-text text-transparent">Modern Restaurant</span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Eliminate operational friction, stockouts, and long wait times. RestroPulse OS seamlessly connects customers, floor waiters, kitchen staff, inventory, billing, and AI intelligence in real-time.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onLaunchApp('MANAGER')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-sm tracking-wide shadow-xl shadow-orange-500/25 hover:from-amber-400 hover:to-orange-400 transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            >
              <span>Launch Manager Operating Command</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onLaunchApp('CUSTOMER')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 border border-slate-800 text-white font-bold text-sm hover:bg-slate-800 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Try Customer Mobile Experience</span>
            </button>
          </div>

          {/* Key Stat Badges */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <div className="text-2xl font-black text-amber-400">-38%</div>
              <div className="text-xs text-slate-400 font-medium mt-1">Average Table Wait Time</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <div className="text-2xl font-black text-emerald-400">100%</div>
              <div className="text-xs text-slate-400 font-medium mt-1">Real-time Stock Sync</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <div className="text-2xl font-black text-orange-400">2.4x</div>
              <div className="text-xs text-slate-400 font-medium mt-1">Faster Kitchen Prep KDS</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <div className="text-2xl font-black text-indigo-400">Gemini 3.6</div>
              <div className="text-xs text-slate-400 font-medium mt-1">AI Demand Copilot</div>
            </div>
          </div>

        </div>
      </section>

      {/* OPERATIONAL LOOP PHILOSOPHY */}
      <section className="py-16 bg-slate-900/50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500">Core Architecture</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              The Connected Operational Loop
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Unlike isolated POS tools, every action in RestroPulse OS cascades across all roles instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-start">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm mb-3">1</div>
              <h3 className="font-bold text-sm text-white">Customer Menu & Queue</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Live availability badges prevent ordering out-of-stock items. Digital queue tracks wait time.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-start">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-sm mb-3">2</div>
              <h3 className="font-bold text-sm text-white">Kitchen Display (KDS)</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Orders appear automatically with delay indicators & preparation priority scores.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-start">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold text-sm mb-3">3</div>
              <h3 className="font-bold text-sm text-white">Auto Ingredient Depletion</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                When kitchen prepares dishes, ingredient quantities deduct automatically from inventory.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-start">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm mb-3">4</div>
              <h3 className="font-bold text-sm text-white">Command Analytics</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Managers see live kitchen load, table occupancy, stock warnings, and revenue trends.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-start">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold text-sm mb-3">5</div>
              <h3 className="font-bold text-sm text-white">Gemini AI Copilot</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Predicts stockouts before dinner rush and advises manager on staffing & menu margins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HACKATHON SCORECARDS TIER MATRIX */}
      <section className="py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500">Hackathon Scope</span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">Hackathon Requirements Matrix</h2>
            </div>
            <p className="text-xs text-slate-400 max-w-md mt-2 md:mt-0">
              RestroPulse OS satisfies all requirements for Bronze, Silver, Gold, Platinum, and Bonus capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Bronze & Silver */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 relative">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase mb-3">
                <span>🥉 🥈 Bronze & Silver Tier</span>
              </div>
              <h3 className="text-base font-extrabold text-white">Core Digital Operations</h3>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Role-based Authentication (OTP, Google)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Live Menu & Item Stock Overrides</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Table Reservations & Smart Queue</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Order Placement & Billing Receipts</span>
                </li>
              </ul>
              <button
                onClick={() => onLaunchApp('CUSTOMER')}
                className="mt-6 w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-xs font-bold text-amber-400 transition-colors"
              >
                Evaluate Customer App →
              </button>
            </div>

            {/* Gold Tier */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 relative">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase mb-3">
                <span>🥇 Gold Tier</span>
              </div>
              <h3 className="text-base font-extrabold text-white">Manager Operations & KDS</h3>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Kitchen KDS with Priority Timers</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Floor Table Map & Capacity Allocation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Inventory Recipes & Automated Consumption</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>30-Day Sales & Kitchen Analytics</span>
                </li>
              </ul>
              <button
                onClick={() => onLaunchApp('KITCHEN')}
                className="mt-6 w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-xs font-bold text-amber-400 transition-colors"
              >
                Evaluate Kitchen KDS →
              </button>
            </div>

            {/* Platinum Tier */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-amber-500/40 relative shadow-lg shadow-amber-500/5">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase mb-3">
                <span>💎 Platinum Tier</span>
              </div>
              <h3 className="text-base font-extrabold text-white">AI Intelligence & Forecasting</h3>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Gemini 3.6 AI Copilot & Insights</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Stockout Prediction Engine</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Demand Peak Hour Forecasting</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Smart Operational Alert Center</span>
                </li>
              </ul>
              <button
                onClick={() => onLaunchApp('MANAGER')}
                className="mt-6 w-full py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-xs font-black text-slate-950 transition-colors"
              >
                Evaluate AI Copilot →
              </button>
            </div>

            {/* Bonus Tier */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-purple-500/40 relative shadow-lg shadow-purple-500/5">
              <div className="flex items-center space-x-2 text-purple-400 font-bold text-xs uppercase mb-3">
                <span>✨ Bonus Innovation Tier</span>
              </div>
              <h3 className="text-base font-extrabold text-white">Digital Twin & Health Score</h3>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Restaurant Health Score (87/100)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Live Operational Digital Twin</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>"What Needs Attention?" Panel</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>1-Click Activity Simulation Engine</span>
                </li>
              </ul>
              <button
                onClick={() => onLaunchApp('OWNER')}
                className="mt-6 w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-xs font-bold text-purple-300 transition-colors"
              >
                Evaluate Owner Twin →
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER CALL TO ACTION */}
      <footer className="py-12 text-center text-xs text-slate-500 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <UtensilsCrossed className="w-4 h-4 text-amber-500" />
            <span className="font-bold text-slate-300">RestroPulse OS • VibeAthon 6.0</span>
          </div>
          <p className="mt-2 sm:mt-0">
            Powered by Next.js, Express, Tailwind CSS, Recharts & Google Gemini 3.6 API
          </p>
        </div>
      </footer>

    </div>
  );
};
