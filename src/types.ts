export type UserRole = 'CUSTOMER' | 'WAITER' | 'KITCHEN' | 'MANAGER' | 'OWNER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
}

export type MenuItemAvailability = 
  | 'AVAILABLE' 
  | 'LOW_STOCK' 
  | 'LIMITED' 
  | 'UNAVAILABLE' 
  | 'COMING_SOON';

export type DietaryTag = 
  | 'VEG' 
  | 'NON_VEG' 
  | 'HIGH_PROTEIN' 
  | 'GLUTEN_FREE' 
  | 'SPICY' 
  | 'CHEF_SPECIAL' 
  | 'POPULAR';

export interface RecipeIngredient {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  preparationTimeMinutes: number;
  availability: MenuItemAvailability;
  popularityScore: number; // 1-100
  spiceLevel: number; // 0-3
  allergens: string[];
  dietaryTags: DietaryTag[];
  recommendedPairingIds: string[];
  recipe: RecipeIngredient[];
  marginPercentage: number;
}

export interface MenuCategory {
  id: string;
  name: string;
  displayOrder: number;
  icon: string;
}

export type InventoryStatus = 'HEALTHY' | 'LOW_STOCK' | 'CRITICAL' | 'OUT_OF_STOCK';

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minReorderLevel: number;
  unit: string;
  supplier: string;
  costPerUnit: number;
  dailyAverageUsage: number;
  status: InventoryStatus;
  lastRestocked: string;
}

export type TableStatus = 'AVAILABLE' | 'OCCUPIED' | 'RESERVED' | 'CLEANING' | 'WAITING';

export interface Table {
  id: string;
  tableNumber: number;
  capacity: number;
  status: TableStatus;
  currentOrderId?: string;
  assignedWaiterId?: string;
  seatedAt?: string;
  section: string;
}

export type ReservationStatus = 
  | 'PENDING' 
  | 'CONFIRMED' 
  | 'SEATED' 
  | 'COMPLETED' 
  | 'CANCELLED' 
  | 'NO_SHOW';

export interface Reservation {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  partySize: number;
  date: string;
  time: string;
  specialRequests?: string;
  status: ReservationStatus;
  assignedTableId?: string;
  createdAt: string;
}

export type QueueStatus = 'WAITING' | 'NOTIFIED' | 'SEATED' | 'CANCELLED' | 'SKIPPED';

export interface QueueEntry {
  id: string;
  queueNumber: string;
  customerName: string;
  customerPhone: string;
  partySize: number;
  joinedAt: string;
  estimatedWaitMinutes: number;
  status: QueueStatus;
  tablePreference?: string;
}

export type OrderStatus = 
  | 'PLACED' 
  | 'CONFIRMED' 
  | 'PREPARING' 
  | 'READY' 
  | 'SERVED' 
  | 'COMPLETED' 
  | 'CANCELLED';

export type OrderPriority = 'NORMAL' | 'HIGH' | 'URGENT';

export interface OrderItem {
  menuItemId: string;
  menuItemName: string;
  price: number;
  quantity: number;
  specialNotes?: string;
  status: 'QUEUED' | 'PREPARING' | 'READY';
}

export interface Order {
  id: string;
  orderNumber: string;
  tableNumber: number;
  customerId?: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  serviceCharge: number;
  total: number;
  status: OrderStatus;
  priority: OrderPriority;
  priorityReason?: string;
  createdTime: string;
  estimatedCompletionTime?: string;
  preparingStartedAt?: string;
  readyAt?: string;
  servedAt?: string;
  waiterId?: string;
  waiterName?: string;
  notes?: string;
}

export type PaymentStatus = 'PENDING' | 'PAID' | 'PARTIALLY_PAID' | 'REFUNDED';

export interface Bill {
  id: string;
  orderId: string;
  orderNumber: string;
  tableNumber: number;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  serviceCharge: number;
  total: number;
  paymentStatus: PaymentStatus;
  paymentMethod?: 'CREDIT_CARD' | 'UPI_QR' | 'CASH' | 'APPLE_PAY';
  createdAt: string;
}

export type StaffShift = 'MORNING' | 'EVENING' | 'NIGHT' | 'FULL_DAY';
export type StaffStatus = 'ONLINE' | 'ON_SHIFT' | 'OFF_SHIFT' | 'BREAK';

export interface Staff {
  id: string;
  name: string;
  role: 'WAITER' | 'CHEF' | 'MANAGER' | 'HOST';
  shift: StaffShift;
  status: StaffStatus;
  assignedTableIds: string[];
  ordersHandledCount: number;
  rating: number;
}

export type CustomerSegment = 'NEW' | 'REGULAR' | 'VIP' | 'AT_RISK';

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  visitCount: number;
  totalSpend: number;
  avgOrderValue: number;
  favoriteItemIds: string[];
  lastVisit: string;
  segment: CustomerSegment;
  dietaryPreferences: string[];
  feedbackScore: number;
}

export type AlertCategory = 'INVENTORY' | 'KITCHEN' | 'TABLE' | 'REVENUE' | 'QUEUE';
export type AlertSeverity = 'CRITICAL' | 'WARNING' | 'OPPORTUNITY' | 'INFO';

export interface OperationalAlert {
  id: string;
  title: string;
  description: string;
  category: AlertCategory;
  severity: AlertSeverity;
  actionText: string;
  actionType: 'RESTOCK' | 'VIEW_ORDER' | 'ASSIGN_STAFF' | 'VIEW_MENU' | 'ACKNOWLEDGE';
  timestamp: string;
  acknowledged: boolean;
  targetId?: string;
}

export interface RestaurantHealthScore {
  overall: number; // 0-100
  customerExperience: number;
  operations: number;
  kitchen: number;
  inventory: number;
  staff: number;
  revenue: number;
  keyRisk: string;
  primaryOpportunity: string;
}

export interface DemandForecast {
  period: string;
  date: string;
  expectedOrdersMin: number;
  expectedOrdersMax: number;
  expectedRevenue: number;
  peakHours: string;
  topDemandItems: { name: string; projectedQty: number }[];
  criticalIngredient: { name: string; currentStockKg: number; requiredKg: number };
  staffingRecommendation: string;
}

export interface AIInsight {
  id: string;
  category: 'REVENUE' | 'MENU' | 'INVENTORY' | 'STAFF' | 'KITCHEN';
  title: string;
  summary: string;
  dataPoints: string[];
  recommendation: string;
  impactScore: 'HIGH' | 'MEDIUM' | 'LOW';
  timestamp: string;
}
