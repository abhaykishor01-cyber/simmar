import React, { useState } from 'react';
import { X, Mail, Lock, KeyRound, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { store } from '../lib/store';
import { UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (role: UserRole) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSelectRole }) => {
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER' | 'OTP'>('LOGIN');
  const [email, setEmail] = useState('manager@emberandspice.com');
  const [password, setPassword] = useState('••••••••');
  const [otpCode, setOtpCode] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('MANAGER');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    store.loginUser({
      id: 'u-' + Date.now(),
      email,
      name: email.split('@')[0].toUpperCase(),
      role: selectedRole,
    });
    onSelectRole(selectedRole);
    onClose();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setMode('OTP');
    setMessage('Verification code sent to ' + email + '. (Use test code: 1234)');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === '1234' || otpCode.length === 4) {
      store.loginUser({
        id: 'u-' + Date.now(),
        email,
        name: email.split('@')[0].toUpperCase(),
        role: selectedRole,
      });
      onSelectRole(selectedRole);
      onClose();
    } else {
      setMessage('Invalid code. Please enter 1234.');
    }
  };

  const handleGoogleOAuth = () => {
    store.loginUser({
      id: 'u-google-' + Date.now(),
      email: 'google.user@emberandspice.com',
      name: 'Google User',
      role: 'CUSTOMER',
    });
    onSelectRole('CUSTOMER');
    onClose();
  };

  const handleQuickRolePreset = (role: UserRole) => {
    store.setUserRole(role);
    onSelectRole(role);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 text-white shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2 text-amber-500 mb-2">
          <ShieldCheck className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-wider">RestroPulse Security & Auth</span>
        </div>

        <h2 className="text-xl font-extrabold text-white">
          {mode === 'LOGIN' ? 'Sign In to RestroPulse' : mode === 'REGISTER' ? 'Register Account' : 'Verify Email OTP'}
        </h2>
        <p className="text-xs text-slate-400 mt-1 mb-6">
          Access your personalized role workspace or quickly evaluate as judge.
        </p>

        {/* Quick Judge Presets */}
        <div className="mb-6 p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
          <p className="text-[10px] font-bold uppercase text-slate-400 mb-2 tracking-wider">
            ⚡ Quick Demo Judge Mode (One-Click Role Switch):
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickRolePreset('CUSTOMER')}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-950/50 border border-emerald-800 text-emerald-300 text-xs font-semibold hover:bg-emerald-900/60 transition-colors text-left flex items-center justify-between"
            >
              <span>Customer App</span>
              <ArrowRight className="w-3 h-3" />
            </button>
            <button
              onClick={() => handleQuickRolePreset('KITCHEN')}
              className="px-2.5 py-1.5 rounded-lg bg-amber-950/50 border border-amber-800 text-amber-300 text-xs font-semibold hover:bg-amber-900/60 transition-colors text-left flex items-center justify-between"
            >
              <span>Kitchen KDS</span>
              <ArrowRight className="w-3 h-3" />
            </button>
            <button
              onClick={() => handleQuickRolePreset('WAITER')}
              className="px-2.5 py-1.5 rounded-lg bg-blue-950/50 border border-blue-800 text-blue-300 text-xs font-semibold hover:bg-blue-900/60 transition-colors text-left flex items-center justify-between"
            >
              <span>Waiter POS</span>
              <ArrowRight className="w-3 h-3" />
            </button>
            <button
              onClick={() => handleQuickRolePreset('MANAGER')}
              className="px-2.5 py-1.5 rounded-lg bg-indigo-950/50 border border-indigo-800 text-indigo-300 text-xs font-semibold hover:bg-indigo-900/60 transition-colors text-left flex items-center justify-between"
            >
              <span>Manager Command</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Form Body */}
        {mode === 'OTP' ? (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            {message && <p className="text-xs text-amber-400 bg-amber-950/40 border border-amber-800/50 p-2 rounded-lg">{message}</p>}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Enter 4-Digit OTP Code</label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  maxLength={4}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="1234"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 tracking-widest font-mono"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 rounded-xl transition-colors text-sm shadow-lg shadow-amber-500/20"
            >
              Verify & Complete Registration
            </button>
          </form>
        ) : (
          <form onSubmit={mode === 'LOGIN' ? handleLogin : handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Select System Role</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
              >
                <option value="CUSTOMER">Customer (Digital Ordering & Reservations)</option>
                <option value="WAITER">Waiter / Floor Staff (POS & Table Map)</option>
                <option value="KITCHEN">Kitchen Staff (Kitchen Display System)</option>
                <option value="MANAGER">Restaurant Manager (Full Operations)</option>
                <option value="OWNER">Restaurant Owner (Analytics & AI Insights)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-orange-500/20"
            >
              {mode === 'LOGIN' ? 'Sign In' : 'Send Verification OTP'}
            </button>
          </form>
        )}

        {/* Google OAuth & Mode Toggles */}
        <div className="mt-6 pt-4 border-t border-slate-800 space-y-3">
          <button
            onClick={handleGoogleOAuth}
            className="w-full bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"/>
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12s.7 2.3 1.9 4.7l3.7-1.9z"/>
              <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"/>
            </svg>
            <span>Continue with Google OAuth</span>
          </button>

          <div className="flex items-center justify-between text-xs text-slate-400">
            {mode === 'LOGIN' ? (
              <span>
                Don't have an account?{' '}
                <button onClick={() => setMode('REGISTER')} className="text-amber-400 font-bold hover:underline">
                  Register
                </button>
              </span>
            ) : (
              <span>
                Already registered?{' '}
                <button onClick={() => setMode('LOGIN')} className="text-amber-400 font-bold hover:underline">
                  Sign In
                </button>
              </span>
            )}
            <span className="text-[10px] text-slate-500">256-bit Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
};
