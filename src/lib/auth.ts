import { User, UserRole } from '../types';

export interface DemoAccount {
  email: string;
  password: string;
  role: UserRole;
  name: string;
  avatar: string;
  title: string;
  description: string;
  badgeColor: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    email: 'owner@restaurant.com',
    password: 'owner123',
    role: 'OWNER',
    name: 'Vikram Seth',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    title: 'Restaurant Owner',
    description: 'Full business overview, sales analytics, P&L financials, staff payroll, and strategic AI insights.',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30'
  },
  {
    email: 'manager@restaurant.com',
    password: 'manager123',
    role: 'MANAGER',
    name: 'Ananya Sharma',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    title: 'General Manager',
    description: 'Floor operations, table map, inventory reorders, menu availability overrides, and AI copilot.',
    badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30'
  },
  {
    email: 'waiter@restaurant.com',
    password: 'waiter123',
    role: 'WAITER',
    name: 'Rajesh Kumar',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    title: 'Head Waiter / POS',
    description: 'Assigned tables, instant order entry, table status updates, waitlist queue, and bill settlement.',
    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30'
  },
  {
    email: 'chef@restaurant.com',
    password: 'chef123',
    role: 'KITCHEN',
    name: 'Master Chef Sanjeev',
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=150&q=80',
    title: 'Head Chef / KDS',
    description: 'Kitchen Display System, live ticket queue, preparing timers, 86 ingredient stock toggle.',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30'
  },
  {
    email: 'customer@restaurant.com',
    password: 'customer123',
    role: 'CUSTOMER',
    name: 'Aarav Patel',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    title: 'VIP Guest',
    description: 'Browse digital menu, place table orders, track live status, book reservations, and view receipts.',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
  }
];

// Define strictly allowed routes per role
export const ROLE_ALLOWED_ROUTES: Record<UserRole, string[]> = {
  OWNER: ['/owner', '/manager', '/waiter', '/chef', '/customer'],
  MANAGER: ['/manager', '/waiter', '/chef', '/customer'],
  WAITER: ['/waiter'],
  KITCHEN: ['/chef'],
  CUSTOMER: ['/customer']
};

// Check if a role is authorized to view a path
export function isAuthorizedForRoute(role: UserRole | null, path: string): boolean {
  if (!role) return false;
  const allowed = ROLE_ALLOWED_ROUTES[role] || [];
  return allowed.some(r => path.startsWith(r));
}

// Map role to default home path
export function getDefaultRouteForRole(role: UserRole): string {
  switch (role) {
    case 'OWNER': return '/owner';
    case 'MANAGER': return '/manager';
    case 'WAITER': return '/waiter';
    case 'KITCHEN': return '/chef';
    case 'CUSTOMER': return '/customer';
    default: return '/customer';
  }
}
import { User } from '../types';

export function authenticate(
  email: string,
  password: string
): User | null {
  const account = DEMO_ACCOUNTS.find(
    (acc) =>
      acc.email.toLowerCase() === email.toLowerCase().trim() &&
      acc.password === password
  );

  if (!account) {
    return null;
  }

  return {
    id: `user-${account.role.toLowerCase()}`,
    email: account.email,
    name: account.name,
    role: account.role,
    avatar: account.avatar,
  };
}