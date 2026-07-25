import { 
  User, 
  UserRole, 
  MenuItem, 
  InventoryItem, 
  Table, 
  Reservation, 
  QueueEntry, 
  Order, 
  Bill, 
  Staff, 
  CustomerProfile, 
  OperationalAlert, 
  RestaurantHealthScore, 
  DemandForecast, 
  AIInsight,
  OrderStatus
} from '../types';

import { 
  INITIAL_RESTAURANT_INFO, 
  INITIAL_CATEGORIES, 
  INITIAL_MENU, 
  INITIAL_INVENTORY, 
  INITIAL_TABLES, 
  INITIAL_RESERVATIONS, 
  INITIAL_QUEUE, 
  INITIAL_ORDERS, 
  INITIAL_STAFF, 
  INITIAL_CUSTOMERS, 
  INITIAL_ALERTS, 
  INITIAL_HEALTH_SCORE, 
  INITIAL_FORECAST, 
  INITIAL_INSIGHTS,
  HISTORICAL_SALES_30_DAYS
} from '../data/seedData';

type Listener = () => void;

class RestroPulseStore {
  private listeners: Set<Listener> = new Set();

  public user: User | null = null;
  public isAuthenticated: boolean = false;

  public restaurantInfo = { ...INITIAL_RESTAURANT_INFO };
  public categories = [...INITIAL_CATEGORIES];
  public menu: MenuItem[] = [...INITIAL_MENU];
  public inventory: InventoryItem[] = [...INITIAL_INVENTORY];
  public tables: Table[] = [...INITIAL_TABLES];
  public reservations: Reservation[] = [...INITIAL_RESERVATIONS];
  public queue: QueueEntry[] = [...INITIAL_QUEUE];
  public orders: Order[] = [...INITIAL_ORDERS];
  public bills: Bill[] = [];
  public staff: Staff[] = [...INITIAL_STAFF];
  public customers: CustomerProfile[] = [...INITIAL_CUSTOMERS];
  public alerts: OperationalAlert[] = [...INITIAL_ALERTS];
  public healthScore: RestaurantHealthScore = { ...INITIAL_HEALTH_SCORE };
  public forecast: DemandForecast = { ...INITIAL_FORECAST };
  public insights: AIInsight[] = [...INITIAL_INSIGHTS];
  public salesHistory = [...HISTORICAL_SALES_30_DAYS];

  constructor() {
    this.loadFromLocalStorage();
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.saveToLocalStorage();
    this.listeners.forEach((l) => l());
  }

  private saveToLocalStorage() {
    try {
      if (typeof window !== 'undefined') {
        const payload = {
          user: this.user,
          isAuthenticated: this.isAuthenticated,
          menu: this.menu,
          inventory: this.inventory,
          tables: this.tables,
          reservations: this.reservations,
          queue: this.queue,
          orders: this.orders,
          bills: this.bills,
          alerts: this.alerts,
          staff: this.staff,
        };
        localStorage.setItem('restropulse_state_v2', JSON.stringify(payload));
      }
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }

  private loadFromLocalStorage() {
    try {
      if (typeof window !== 'undefined') {
        const raw = localStorage.getItem('restropulse_state_v2');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.menu) this.menu = parsed.menu;
          if (parsed.inventory) this.inventory = parsed.inventory;
          if (parsed.tables) this.tables = parsed.tables;
          if (parsed.reservations) this.reservations = parsed.reservations;
          if (parsed.queue) this.queue = parsed.queue;
          if (parsed.orders) this.orders = parsed.orders;
          if (parsed.bills) this.bills = parsed.bills;
          if (parsed.alerts) this.alerts = parsed.alerts;
          if (parsed.staff) this.staff = parsed.staff;
          if (parsed.user && parsed.isAuthenticated) {
            this.user = parsed.user;
            this.isAuthenticated = parsed.isAuthenticated;
          }
        }
      }
    } catch (e) {
      console.warn('LocalStorage load failed', e);
    }
  }

  // Auth Management
  public loginUser(user: User) {
    this.user = user;
    this.isAuthenticated = true;
    this.notify();
  }

  public setUserRole(role: UserRole) {
    if (!this.user) {
      this.user = {
        id: 'u-' + Date.now(),
        name: role === 'CUSTOMER' ? 'Aarav Patel' : role === 'WAITER' ? 'Rajesh Kumar' : role === 'KITCHEN' ? 'Master Chef Sanjeev' : role === 'MANAGER' ? 'Ananya Sharma' : 'Vikram Seth',
        email: `${role.toLowerCase()}@restaurant.com`,
        role: role,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      };
    } else {
      this.user = { ...this.user, role };
    }
    this.isAuthenticated = true;
    this.notify();
  }

  public logout() {
    this.user = null;
    this.isAuthenticated = false;
    this.notify();
  }

  // Staff Management (Owner / Manager)
  public addStaffMember(staffData: Omit<Staff, 'id' | 'ordersHandledCount' | 'rating'>) {
    const newStaff: Staff = {
      ...staffData,
      id: 'stf-' + Date.now(),
      ordersHandledCount: 0,
      rating: 4.8,
    };
    this.staff = [newStaff, ...this.staff];
    this.notify();
    return newStaff;
  }

  public removeStaffMember(id: string) {
    this.staff = this.staff.filter((s) => s.id !== id);
    this.notify();
  }

  // Menu Operations & Live Item Overrides
  public updateMenuItemAvailability(id: string, availability: MenuItem['availability']) {
    this.menu = this.menu.map((item) =>
      item.id === id ? { ...item, availability } : item
    );
    this.notify();
  }

  // Inventory Management
  public updateInventoryStock(id: string, newStock: number) {
    this.inventory = this.inventory.map((item) => {
      if (item.id === id) {
        let status: InventoryItem['status'] = 'HEALTHY';
        if (newStock <= 0) status = 'OUT_OF_STOCK';
        else if (newStock <= item.minReorderLevel / 2) status = 'CRITICAL';
        else if (newStock <= item.minReorderLevel) status = 'LOW_STOCK';

        // Automatically sync menu availability if stock depleted!
        if (newStock <= 0) {
          this.syncMenuWithDepletedIngredient(item.name);
        }

        return { ...item, currentStock: newStock, status };
      }
      return item;
    });
    this.recalculateAlerts();
    this.notify();
  }

  private syncMenuWithDepletedIngredient(ingredientName: string) {
    const nameLower = ingredientName.toLowerCase();
    this.menu = this.menu.map((m) => {
      const usesIngredient = m.recipe.some((r) => r.ingredientName.toLowerCase().includes(nameLower) || nameLower.includes(r.ingredientName.toLowerCase()));
      if (usesIngredient) {
        return { ...m, availability: 'UNAVAILABLE' };
      }
      return m;
    });
  }

  // Automatic Inventory Consumption on Order Preparation
  private consumeIngredientsForOrder(order: Order) {
    order.items.forEach((orderItem) => {
      const menuItem = this.menu.find((m) => m.id === orderItem.menuItemId);
      if (menuItem && menuItem.recipe) {
        menuItem.recipe.forEach((ingredient) => {
          const inv = this.inventory.find((i) => i.id === ingredient.ingredientId || i.name.toLowerCase().includes(ingredient.ingredientName.toLowerCase()));
          if (inv) {
            const consumedQty = ingredient.quantity * orderItem.quantity;
            const updatedStock = Math.max(0, Number((inv.currentStock - consumedQty).toFixed(2)));
            this.updateInventoryStock(inv.id, updatedStock);
          }
        });
      }
    });
  }

  // Order Operations
  public placeOrder(
    tableNumber: number,
    customerName: string,
    items: { menuItemId: string; menuItemName: string; price: number; quantity: number; specialNotes?: string }[],
    notes?: string
  ): Order {
    const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
    const tax = Number((subtotal * 0.08).toFixed(2));
    const serviceCharge = Number((subtotal * 0.05).toFixed(2));
    const total = Number((subtotal + tax + serviceCharge).toFixed(2));

    const newOrder: Order = {
      id: 'ord-' + Date.now(),
      orderNumber: '#' + Math.floor(1000 + Math.random() * 9000),
      tableNumber,
      customerName: customerName || 'Guest Table ' + tableNumber,
      items: items.map((i) => ({ ...i, status: 'QUEUED' })),
      subtotal,
      tax,
      serviceCharge,
      total,
      status: 'PLACED',
      priority: 'NORMAL',
      createdTime: new Date().toISOString(),
      notes,
    };

    this.orders = [newOrder, ...this.orders];

    // Mark table occupied if available
    this.tables = this.tables.map((t) =>
      t.tableNumber === tableNumber ? { ...t, status: 'OCCUPIED', currentOrderId: newOrder.id, seatedAt: new Date().toISOString() } : t
    );

    this.notify();
    return newOrder;
  }

  public updateOrderStatus(orderId: string, status: OrderStatus) {
    let orderToUpdate: Order | undefined;

    this.orders = this.orders.map((ord) => {
      if (ord.id === orderId) {
        const updated = { ...ord, status };
        if (status === 'PREPARING' && !ord.preparingStartedAt) {
          updated.preparingStartedAt = new Date().toISOString();
        } else if (status === 'READY') {
          updated.readyAt = new Date().toISOString();
        } else if (status === 'SERVED') {
          updated.servedAt = new Date().toISOString();
        }
        orderToUpdate = updated;
        return updated;
      }
      return ord;
    });

    if (orderToUpdate && status === 'PREPARING') {
      this.consumeIngredientsForOrder(orderToUpdate);
    }

    if (orderToUpdate && status === 'COMPLETED') {
      this.generateBillForOrder(orderToUpdate);
      // Free table
      this.tables = this.tables.map((t) =>
        t.tableNumber === orderToUpdate?.tableNumber ? { ...t, status: 'CLEANING', currentOrderId: undefined } : t
      );
    }

    this.notify();
  }

  public generateBillForOrder(order: Order): Bill {
    const bill: Bill = {
      id: 'bill-' + Date.now(),
      orderId: order.id,
      orderNumber: order.orderNumber,
      tableNumber: order.tableNumber,
      customerName: order.customerName,
      items: order.items,
      subtotal: order.subtotal,
      discount: 0,
      tax: order.tax,
      serviceCharge: order.serviceCharge,
      total: order.total,
      paymentStatus: 'PAID',
      paymentMethod: 'UPI_QR',
      createdAt: new Date().toISOString(),
    };

    this.bills = [bill, ...this.bills];
    return bill;
  }

  // Reservations
  public createReservation(data: Omit<Reservation, 'id' | 'createdAt' | 'status'>): Reservation {
    const res: Reservation = {
      ...data,
      id: 'res-' + Date.now(),
      status: 'CONFIRMED',
      createdAt: new Date().toISOString(),
    };
    this.reservations = [res, ...this.reservations];

    // Find suitable table
    const table = this.tables.find((t) => t.status === 'AVAILABLE' && t.capacity >= res.partySize);
    if (table) {
      res.assignedTableId = table.id;
      this.tables = this.tables.map((t) => (t.id === table.id ? { ...t, status: 'RESERVED' } : t));
    }

    this.notify();
    return res;
  }

  // Queue Operations
  public joinQueue(customerName: string, customerPhone: string, partySize: number, tablePreference?: string): QueueEntry {
    const count = this.queue.filter((q) => q.status === 'WAITING').length;
    const qNum = 'A-' + (30 + count + 1);
    const estimatedWait = Math.max(10, (count + 1) * 8);

    const entry: QueueEntry = {
      id: 'q-' + Date.now(),
      queueNumber: qNum,
      customerName,
      customerPhone,
      partySize,
      joinedAt: new Date().toISOString(),
      estimatedWaitMinutes: estimatedWait,
      status: 'WAITING',
      tablePreference,
    };

    this.queue = [...this.queue, entry];
    this.notify();
    return entry;
  }

  public advanceQueueStatus(id: string, status: QueueEntry['status']) {
    this.queue = this.queue.map((q) => (q.id === id ? { ...q, status } : q));
    this.notify();
  }

  // Tables
  public updateTableStatus(tableId: string, status: Table['status']) {
    this.tables = this.tables.map((t) => (t.id === tableId ? { ...t, status } : t));
    this.notify();
  }

  public assignWaiterToTable(tableId: string, waiterId: string) {
    this.tables = this.tables.map((t) => (t.id === tableId ? { ...t, assignedWaiterId: waiterId } : t));
    this.notify();
  }

  // Operational Alerts
  public acknowledgeAlert(id: string) {
    this.alerts = this.alerts.map((a) => (a.id === id ? { ...a, acknowledged: true } : a));
    this.notify();
  }

  private recalculateAlerts() {
    // Auto-generate alerts if critical inventory
    this.inventory.forEach((inv) => {
      if (inv.status === 'CRITICAL' || inv.status === 'LOW_STOCK') {
        const existing = this.alerts.find((a) => a.targetId === inv.id && !a.acknowledged);
        if (!existing) {
          const newAlert: OperationalAlert = {
            id: 'alt-' + Date.now() + Math.random().toString(36).substring(2, 5),
            title: `Low Stock Alert: ${inv.name}`,
            description: `Current stock of ${inv.name} is ${inv.currentStock} ${inv.unit}. Below minimum threshold of ${inv.minReorderLevel} ${inv.unit}.`,
            category: 'INVENTORY',
            severity: inv.status === 'CRITICAL' ? 'CRITICAL' : 'WARNING',
            actionText: `Restock ${inv.name}`,
            actionType: 'RESTOCK',
            timestamp: 'Just now',
            acknowledged: false,
            targetId: inv.id,
          };
          this.alerts = [newAlert, ...this.alerts];
        }
      }
    });
  }

  // DEMO SIMULATION MODE TRIGGER
  public runLiveSimulationCycle() {
    // 1. Pick a table and place order
    const availTable = this.tables.find((t) => t.status === 'AVAILABLE') || this.tables[0];
    const newOrder = this.placeOrder(
      availTable.tableNumber,
      'Demo Sim Guest',
      [
        { menuItemId: 'item-2', menuItemName: 'Royal Chicken Biryani', price: 22.00, quantity: 2 },
        { menuItemId: 'item-1', menuItemName: 'Smoked Paneer Tikka', price: 16.50, quantity: 1 },
      ],
      'Simulation Triggered Order'
    );

    // 2. Kitchen accepts and prepares order (triggers inventory depletion)
    setTimeout(() => {
      this.updateOrderStatus(newOrder.id, 'PREPARING');
    }, 1000);

    // 3. Mark ready after short delay
    setTimeout(() => {
      this.updateOrderStatus(newOrder.id, 'READY');
    }, 3500);

    // 4. Deplete chicken stock to trigger low-stock alert
    setTimeout(() => {
      const chicken = this.inventory.find((i) => i.id === 'inv-chicken');
      if (chicken) {
        this.updateInventoryStock(chicken.id, 2.5); // set to critical
      }
    }, 4500);
  }
}

export const store = new RestroPulseStore();
