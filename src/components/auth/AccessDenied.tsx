import React from 'react';
import { ShieldAlert, Lock, ArrowLeft, ShieldX, Home } from 'lucide-react';
import { UserRole } from '../../types';
import { getDefaultRouteForRole } from '../../lib/auth';

interface AccessDeniedProps {
  userRole: UserRole | null;
  attemptedPath: string;
  onNavigate: (path: string) => void;
  onLogout: () => void;
}

export const AccessDenied: React.FC<AccessDeniedProps> = ({
  userRole,
  attemptedPath,
  onNavigate,
  onLogout,
}) => {
  const defaultPath = userRole ? getDefaultRouteForRole(userRole) : '/login';

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 text-white font-sans">
      <div className="max-w-lg w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-center space-y-6 relative overflow-hidden">
        
        {/* Glow Accent */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-rose-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Shield Icon */}
        <div className="mx-auto w-20 h-20 rounded-3xl bg-rose-950/60 border border-rose-500/40 flex items-center justify-center text-rose-500 shadow-xl shadow-rose-950/50">
          <ShieldX className="w-10 h-10 animate-bounce" />
        </div>

        {/* Title */}
        <div className="space-y-2">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-rose-400 bg-rose-950/80 border border-rose-800/80 px-3 py-1 rounded-full">
            HTTP 403 Forbidden Access
          </span>
          <h1 className="text-2xl font-black text-white tracking-tight">
            Unauthorized Role Access
          </h1>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
            Your current account role <strong className="text-amber-400 uppercase">({userRole || 'ANONYMOUS'})</strong> does not have permission to view <span className="font-mono text-slate-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">{attemptedPath}</span>.
          </p>
        </div>

        {/* RBAC Security Details */}
        <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800/80 text-left space-y-2.5 text-xs">
          <div className="flex items-center space-x-2 text-slate-300 font-bold border-b border-slate-800/80 pb-2">
            <Lock className="w-4 h-4 text-amber-400" />
            <span>Strict Role-Based Security Violation</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-normal">
            RestroPulse OS enforces strict server-verified authorization rules. To view Owner analytics, P&L financials, or Manager controls, you must authenticate as an authorized account.
          </p>
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => onNavigate(defaultPath)}
            className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold py-3 px-4 rounded-2xl transition-all text-xs flex items-center justify-center space-x-2 shadow-lg shadow-orange-500/20"
          >
            <Home className="w-4 h-4" />
            <span>Return to My Authorized Dashboard</span>
          </button>

          <button
            onClick={onLogout}
            className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-bold py-3 px-4 rounded-2xl transition-colors text-xs flex items-center justify-center space-x-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Switch Account</span>
          </button>
        </div>

        <p className="text-[10px] text-slate-500">
          Security Incident ID: <span className="font-mono text-slate-400">SEC-{Date.now().toString().slice(-6)}</span> • RestroPulse Enterprise RBAC v2.4
        </p>

      </div>
    </div>
  );
};
