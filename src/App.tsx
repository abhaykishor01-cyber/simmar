import React, { useState, useEffect } from 'react';
import { LoginPage } from './components/auth/LoginPage';
import { StaffLoginPage } from './components/auth/StaffLoginPage';
import { AccessDenied } from './components/auth/AccessDenied';
import { RoleHeader } from './components/common/RoleHeader';
import { LandingPage } from './components/LandingPage';
import { CustomerView } from './components/customer/CustomerView';
import { KitchenDisplay } from './components/kitchen/KitchenDisplay';
import { StaffWorkspace } from './components/staff/StaffWorkspace';
import { ManagerDashboard } from './components/manager/ManagerDashboard';
import { OwnerDashboard } from './components/owner/OwnerDashboard';
import { store } from './lib/store';
import { UserRole } from './types';
import { isAuthorizedForRoute, getDefaultRouteForRole } from './lib/auth';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(store.isAuthenticated);
  const [currentUser, setCurrentUser] = useState(store.user);
  const [isStaffMode, setIsStaffMode] = useState<boolean>(false);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return window.location.hash.replace('#', '') || (store.user ? getDefaultRouteForRole(store.user.role) : '/customer');
    }
    return store.user ? getDefaultRouteForRole(store.user.role) : '/customer';
  });
  const [isSaasLandingOpen, setIsSaasLandingOpen] = useState<boolean>(false);

  useEffect(() => {
    const unsub = store.subscribe(() => {
      setIsAuthenticated(store.isAuthenticated);
      setCurrentUser(store.user ? { ...store.user } : null);
    });
    return unsub;
  }, []);

  // Listen to hash changes for deep linking
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setCurrentPath(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (path: string) => {
    setCurrentPath(path);
    if (typeof window !== 'undefined') {
      window.location.hash = path;
    }
  };

  const handleLoginSuccess = (role: UserRole) => {
    const defaultRoute = getDefaultRouteForRole(role);
    navigateTo(defaultRoute);
  };

  const handleLogout = () => {
    store.logout();
    setIsSaasLandingOpen(false);
    setIsStaffMode(false);
  };

  // 1. Unauthenticated State -> Render Customer Login or Staff Portal
  if (!isAuthenticated || !currentUser) {
    if (isStaffMode) {
      return (
        <StaffLoginPage
          onLoginSuccess={handleLoginSuccess}
          onNavigateCustomer={() => setIsStaffMode(false)}
        />
      );
    }
    return (
      <LoginPage
        onLoginSuccess={handleLoginSuccess}
        onNavigateStaffPortal={() => setIsStaffMode(true)}
        onViewLandingPage={() => setIsSaasLandingOpen(!isSaasLandingOpen)}
      />
    );
  }

  // 2. SaaS Landing Overview Mode
  if (isSaasLandingOpen) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
        <RoleHeader
          user={currentUser}
          onLogout={handleLogout}
          onViewSaasLanding={() => setIsSaasLandingOpen(false)}
          isSaasLandingOpen={true}
        />
        <LandingPage
          onLaunchApp={(role) => {
            store.setUserRole(role);
            setIsSaasLandingOpen(false);
            navigateTo(getDefaultRouteForRole(role));
          }}
        />
      </div>
    );
  }

  // 3. Check Role Authorization Guard for requested path
  const isAuthorized = isAuthorizedForRoute(currentUser.role, currentPath);

  if (!isAuthorized) {
    return (
      <AccessDenied
        userRole={currentUser.role}
        attemptedPath={currentPath}
        onNavigate={navigateTo}
        onLogout={handleLogout}
      />
    );
  }

  // 4. Authorized State -> Render Role Dashboard View
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-950 flex flex-col">
      
      {/* Role Header */}
      <RoleHeader
        user={currentUser}
        onLogout={handleLogout}
        onViewSaasLanding={() => setIsSaasLandingOpen(true)}
        isSaasLandingOpen={isSaasLandingOpen}
      />

      {/* Role Navigation Bar for multi-role personas (e.g. Owner/Manager switching views) */}
      {(currentUser.role === 'OWNER' || currentUser.role === 'MANAGER') && (
        <div className="bg-slate-900/80 border-b border-slate-800/80 px-4 py-2 flex items-center space-x-2 text-xs overflow-x-auto shrink-0">
          <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mr-2 shrink-0">
            Navigation Views:
          </span>
          
          {currentUser.role === 'OWNER' && (
            <button
              onClick={() => navigateTo('/owner')}
              className={`px-3 py-1 rounded-lg font-extrabold transition-colors shrink-0 ${
                currentPath.startsWith('/owner') ? 'bg-rose-500 text-slate-950 shadow-md' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              Owner Analytics
            </button>
          )}

          <button
            onClick={() => navigateTo('/manager')}
            className={`px-3 py-1 rounded-lg font-extrabold transition-colors shrink-0 ${
              currentPath.startsWith('/manager') ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Manager Command
          </button>

          <button
            onClick={() => navigateTo('/waiter')}
            className={`px-3 py-1 rounded-lg font-extrabold transition-colors shrink-0 ${
              currentPath.startsWith('/waiter') ? 'bg-blue-500 text-slate-950 shadow-md' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Waiter POS
          </button>

          <button
            onClick={() => navigateTo('/chef')}
            className={`px-3 py-1 rounded-lg font-extrabold transition-colors shrink-0 ${
              currentPath.startsWith('/chef') ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Kitchen KDS
          </button>

          <button
            onClick={() => navigateTo('/customer')}
            className={`px-3 py-1 rounded-lg font-extrabold transition-colors shrink-0 ${
              currentPath.startsWith('/customer') ? 'bg-emerald-500 text-slate-950 shadow-md' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Customer App
          </button>
        </div>
      )}

      {/* Main View Router */}
      <div className="flex-1">
        {currentPath.startsWith('/owner') && <OwnerDashboard />}
        {currentPath.startsWith('/manager') && <ManagerDashboard />}
        {currentPath.startsWith('/waiter') && <StaffWorkspace />}
        {currentPath.startsWith('/chef') && <KitchenDisplay />}
        {currentPath.startsWith('/customer') && <CustomerView />}
      </div>

    </div>
  );
}
