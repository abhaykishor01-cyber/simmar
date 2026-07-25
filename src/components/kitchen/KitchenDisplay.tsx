import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  ChefHat, 
  Filter, 
  TrendingUp, 
  Zap,
  RotateCw
} from 'lucide-react';
import { store } from '../../lib/store';
import { Order, OrderStatus } from '../../types';

export const KitchenDisplay: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>(store.orders);
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PLACED' | 'PREPARING' | 'READY'>('ALL');

  useEffect(() => {
    const unsub = store.subscribe(() => {
      setOrders([...store.orders]);
    });
    return unsub;
  }, []);

  const handleUpdateStatus = (orderId: string, status: OrderStatus) => {
    store.updateOrderStatus(orderId, status);
  };

  const filteredOrders = orders.filter((o) => {
    if (o.status === 'COMPLETED' || o.status === 'CANCELLED') return false;
    if (statusFilter === 'ALL') return true;
    return o.status === statusFilter;
  });

  const activePrepCount = orders.filter((o) => o.status === 'PREPARING').length;
  const delayedCount = orders.filter((o) => o.priority === 'HIGH' || o.priority === 'URGENT').length;

  return (
    <div className="bg-slate-950 text-slate-100 min-h-[calc(100vh-4rem)] p-4 sm:p-6 space-y-6">
      
      {/* KDS HEADER BAR */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">Kitchen Display System (KDS)</h1>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded">
                Live Station
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Real-time order prep pipeline, recipe sync & priority management</p>
          </div>
        </div>

        {/* Workload Meter */}
        <div className="flex items-center space-x-4 bg-slate-950/80 border border-slate-800 px-4 py-2.5 rounded-xl text-xs">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Active Line Load</span>
            <span className="text-amber-400 font-black text-base">{activePrepCount} Orders Cooking</span>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Priority / Delayed</span>
            <span className="text-rose-400 font-black text-base">{delayedCount} Flagged</span>
          </div>
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          {['ALL', 'PLACED', 'PREPARING', 'READY'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                statusFilter === st
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {st === 'ALL' ? 'All Kitchen Tickets' : st}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-400 font-medium hidden sm:inline">Auto-refreshing live websocket feed</span>
      </div>

      {/* KITCHEN TICKETS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredOrders.length === 0 ? (
          <div className="col-span-full py-16 text-center text-slate-500 text-xs bg-slate-900/40 rounded-2xl border border-dashed border-slate-800">
            No orders in this station filter. Kitchen line is up to date!
          </div>
        ) : (
          filteredOrders.map((order) => {
            const isHighPriority = order.priority === 'HIGH' || order.priority === 'URGENT';

            return (
              <div
                key={order.id}
                className={`bg-slate-900 border rounded-2xl p-5 flex flex-col justify-between transition-all ${
                  isHighPriority 
                    ? 'border-rose-800/80 shadow-lg shadow-rose-950/30' 
                    : order.status === 'PREPARING'
                    ? 'border-amber-500/50'
                    : 'border-slate-800'
                }`}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between border-b border-slate-800 pb-3 mb-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-base font-black text-white">{order.orderNumber}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-black bg-slate-800 text-amber-400">
                          Table #{order.tableNumber}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium">Guest: {order.customerName}</span>
                    </div>

                    <div className="text-right">
                      <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                        order.status === 'PREPARING' 
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse'
                          : 'bg-slate-800 text-slate-300'
                      }`}>
                        {order.status}
                      </span>
                      {isHighPriority && (
                        <span className="block text-[9px] text-rose-400 font-bold mt-1">⚠️ {order.priorityReason || 'High Priority'}</span>
                      )}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-2 mb-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 flex items-start justify-between text-xs">
                        <div>
                          <span className="font-extrabold text-white text-sm">{item.quantity}× </span>
                          <span className="font-bold text-slate-200">{item.menuItemName}</span>
                          {item.specialNotes && (
                            <p className="text-[10px] text-amber-400 mt-0.5 italic">Note: {item.specialNotes}</p>
                          )}
                        </div>
                        <span className="text-[10px] text-slate-500 font-medium uppercase">{item.status}</span>
                      </div>
                    ))}
                  </div>

                  {order.notes && (
                    <div className="p-2 bg-amber-950/30 border border-amber-800/40 rounded-lg text-[11px] text-amber-300 mb-4">
                      <strong>Customer Request:</strong> {order.notes}
                    </div>
                  )}
                </div>

                {/* KDS Action Controls */}
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  {order.status === 'PLACED' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'PREPARING')}
                      className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-colors flex items-center justify-center space-x-1.5"
                    >
                      <Flame className="w-4 h-4" />
                      <span>Start Preparing (Deduct Stock)</span>
                    </button>
                  )}

                  {order.status === 'PREPARING' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'READY')}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs transition-colors flex items-center justify-center space-x-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Mark Order Ready for Waiter</span>
                    </button>
                  )}

                  {order.status === 'READY' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'SERVED')}
                      className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-emerald-400 font-bold text-xs transition-colors border border-slate-700"
                    >
                      Mark Order Served
                    </button>
                  )}
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
