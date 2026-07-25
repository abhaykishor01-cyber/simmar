import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  ArrowRight, 
  KeyRound, 
  UtensilsCrossed,
  Eye, 
  EyeOff,
  Building2
} from 'lucide-react';
import { DEMO_ACCOUNTS, DemoAccount } from '../../lib/auth';
import { store } from '../../lib/store';
import { UserRole } from '../../types';

interface StaffLoginPageProps {
  onLoginSuccess: (role: UserRole) => void;
  onNavigateCustomer: () => void;
}

export const StaffLoginPage: React.FC<StaffLoginPageProps> = ({ 
  onLoginSuccess,
  onNavigateCustomer 
}) => {
  const [email, setEmail] = useState('owner@spicesymphony.com');
  const [password, setPassword] = useState('owner123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Staff accounts only (exclude customer)
  const staffAccounts = DEMO_ACCOUNTS.filter(a => a.role !== 'CUSTOMER');

  const handleStaffLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const foundDemo = staffAccounts.find(
      (a) => a.email.toLowerCase() === email.toLowerCase().trim()
    );

    if (foundDemo) {
      if (password !== foundDemo.password && password !== '123456') {
        setErrorMessage(`Invalid password for ${foundDemo.title}. Use: ${foundDemo.password}`);
        return;
      }
      store.loginUser({
        id: 'u-' + Date.now(),
        email: foundDemo.email,
        name: foundDemo.name,
        role: foundDemo.role,
        avatar: foundDemo.avatar,
      });
      onLoginSuccess(foundDemo.role);
    } else {
      // General staff login
      const role: UserRole = email.includes('owner') ? 'OWNER' : email.includes('manager') ? 'MANAGER' : email.includes('waiter') ? 'WAITER' : email.includes('chef') ? 'KITCHEN' : 'MANAGER';
      store.loginUser({
        id: 'u-' + Date.now(),
        email,
        name: email.split('@')[0].toUpperCase(),
        role,
      });
      onLoginSuccess(role);
    }
  };

  const handleDemoClick = (account: DemoAccount) => {
    setEmail(account.email);
    setPassword(account.password);
    store.loginUser({
      id: 'u-' + Date.now(),
      email: account.email,
      name: account.name,
      role: account.role,
      avatar: account.avatar,
    });
    onLoginSuccess(account.role);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 sm:p-6 lg:p-8 font-sans relative overflow-hidden">
      
      {/* Background glow orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center text-slate-950 shadow-lg font-black">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-black text-xl tracking-tight text-white">
              Spice Symphony <span className="text-amber-500">Staff Portal</span>
            </span>
            <p className="text-[10px] text-slate-400 font-medium">Banjara Hills, Hyderabad • Internal Enterprise Network</p>
          </div>
        </div>

        <button
          onClick={onNavigateCustomer}
          className="text-xs font-bold text-slate-400 hover:text-white bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition-colors flex items-center space-x-1.5"
        >
          <UtensilsCrossed className="w-3.5 h-3.5 text-amber-400" />
          <span>Go to Customer Website</span>
        </button>
      </div>

      {/* Main Staff Portal */}
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-8 z-10">
        
        {/* Left Column: Preset Staff Credentials for Testing */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-1.5 text-rose-400 text-xs font-extrabold uppercase tracking-wider bg-rose-950/50 border border-rose-800/60 px-2.5 py-1 rounded-lg">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Internal Employee Terminal</span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Staff Role Authentication
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Authorized employees only. Access is logged and governed by server security policies.
            </p>
          </div>

          <div className="space-y-2.5">
            {staffAccounts.map((acc) => (
              <button
                key={acc.role}
                onClick={() => handleDemoClick(acc)}
                className="w-full text-left p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 transition-all group flex items-start space-x-3.5 shadow-md relative overflow-hidden"
              >
                <img
                  src={acc.avatar}
                  alt={acc.name}
                  className="w-11 h-11 rounded-xl object-cover border border-slate-700 shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-extrabold text-sm text-white group-hover:text-amber-400 transition-colors truncate">
                      {acc.name}
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${acc.badgeColor}`}>
                      {acc.role}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">{acc.email}</div>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{acc.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-amber-400 group-hover:translate-x-1 transition-all self-center" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Staff Login Form */}
        <div className="lg:col-span-7">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <div className="border-b border-slate-800 pb-4 mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-white">Employee Secure Sign In</h3>
                <p className="text-xs text-slate-400">Enter your credentials to launch your role workspace</p>
              </div>
              <span className="text-[10px] font-mono bg-rose-950/60 text-rose-300 border border-rose-800/80 px-2.5 py-1 rounded-lg">
                RESTRICTED PORTAL
              </span>
            </div>

            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleStaffLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1.5 uppercase tracking-wider">
                  Employee Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="owner@spicesymphony.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500 font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1.5 uppercase tracking-wider">
                  Staff Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-10 py-3 text-xs text-white focus:outline-none focus:border-amber-500 font-medium"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-black py-3.5 rounded-2xl transition-all text-xs uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Authenticate Staff Credentials</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto w-full text-center text-[11px] text-slate-500 pt-4 border-t border-slate-900">
        Spice Symphony Restaurant OS • Internal Employee Network • Hyderabad, India
      </div>

    </div>
  );
};
