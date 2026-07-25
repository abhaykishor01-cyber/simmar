import React, { useState, useEffect } from 'react';
import { 
  Users, 
  MapPin, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Search, 
  Utensils, 
  X,
  AlertCircle
} from 'lucide-react';
import { store } from '../../lib/store';
import { Table, MenuItem } from '../../types';
import { formatINR } from '../../lib/formatters';

export const StaffWorkspace: React.FC = () => {
  const [tables, setTables] = useState<Table[]>(store.tables);
  const [selectedSection, setSelectedSection] = useState<string>('ALL');
  const [activeTable, setActiveTable] = useState<Table | null>(null);
  const [showPosModal, setShowPosModal] = useState(false);

  // POS Order State
  const [posCart, setPosCart] = useState<{ item: MenuItem; qty: number }[]>([]);

  useEffect(() => {
    const unsub = store.subscribe(() => {
      setTables([...store.tables]);
    });
    return unsub;
  }, []);

  const filteredTables = tables.filter((t) => {
    if (selectedSection === 'ALL') return true;
    return t.section === selectedSection;
  });

  const handleStatusToggle = (tableId: string, status: Table['status']) => {
    store.updateTableStatus(tableId, status);
    if (activeTable && activeTable.id === tableId) {
      setActiveTable({ ...activeTable, status });
    }
  };

  const addToPosCart = (item: MenuItem) => {
    if (item.availability === 'UNAVAILABLE') return;
    setPosCart((prev) => {
      const existing = prev.find((p) => p.item.id === item.id);
      if (existing) {
        return prev.map((p) => (p.item.id === item.id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const handleSubmitPosOrder = () => {
    if (!activeTable || posCart.length === 0) return;
    store.placeOrder(
      activeTable.tableNumber,
      `Table #${activeTable.tableNumber} Guest`,
      posCart.map((p) => ({
        menuItemId: p.item.id,
        menuItemName: p.item.name,
        price: p.item.price,
        quantity: p.qty,
      }))
    );
    setPosCart([]);
    setShowPosModal(false);
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-[calc(100vh-4rem)] p-4 sm:p-6 space-y-6">
      
      {/* STAFF HEADER */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">Waiter Floor POS Terminal</h1>
            <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded">
              Shift: Rajesh Kumar
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">Banjara Hills, Hyderabad • Live table monitoring & POS order entry</p>
        </div>

        {/* Section Filters */}
        <div className="flex items-center space-x-2">
          {['ALL', 'Main Courtyard', 'Terrace Garden', 'Royal VIP Dining'].map((sec) => (
            <button
              key={sec}
              onClick={() => setSelectedSection(sec)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                selectedSection === sec
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      {/* TABLE MAP GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredTables.map((tbl) => {
          const isOccupied = tbl.status === 'OCCUPIED';
          const isReserved = tbl.status === 'RESERVED';
          const isWaiting = tbl.status === 'WAITING';

          return (
            <button
              key={tbl.id}
              onClick={() => setActiveTable(tbl)}
              className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all transform hover:-translate-y-0.5 ${
                isOccupied
                  ? 'bg-amber-950/40 border-amber-500/60 text-white'
                  : isReserved
                  ? 'bg-indigo-950/40 border-indigo-500/60 text-white'
                  : isWaiting
                  ? 'bg-blue-950/40 border-blue-500/60 text-white'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-base font-black">Table #{tbl.tableNumber}</span>
                <span className={`w-2.5 h-2.5 rounded-full ${
                  isOccupied ? 'bg-amber-400 animate-pulse' : isReserved ? 'bg-indigo-400' : 'bg-emerald-400'
                }`} />
              </div>

              <div className="mt-3 text-xs space-y-1">
                <div className="text-[10px] text-slate-400 flex items-center">
                  <Users className="w-3 h-3 mr-1" /> {tbl.capacity} Seats ({tbl.section})
                </div>
                <div className="font-extrabold uppercase text-[10px]">
                  Status: {tbl.status}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* SELECTED TABLE DETAILS MODAL */}
      {activeTable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 text-white space-y-5 shadow-2xl relative">
            <button onClick={() => setActiveTable(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-lg font-black text-white">Table #{activeTable.tableNumber} Controls</h3>
              <p className="text-xs text-slate-400">{activeTable.section} • Capacity {activeTable.capacity} Guests</p>
            </div>

            {/* Change Status Buttons */}
            <div>
              <span className="block text-xs font-bold text-slate-300 mb-2">Toggle Table Status:</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {(['AVAILABLE', 'OCCUPIED', 'WAITING', 'CLEANING'] as Table['status'][]).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleStatusToggle(activeTable.id, st)}
                    className={`py-2 rounded-xl font-bold border transition-colors ${
                      activeTable.status === st
                        ? 'bg-amber-500 border-amber-500 text-slate-950'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* POS Order Button */}
            <div className="pt-2">
              <button
                onClick={() => setShowPosModal(true)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs shadow-lg hover:from-amber-400 hover:to-orange-400"
              >
                Create POS Order for Table #{activeTable.tableNumber}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POS ORDER MODAL */}
      {showPosModal && activeTable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-6 text-white space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowPosModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-extrabold text-base">POS Order Entry • Table #{activeTable.tableNumber}</h3>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {store.menu.map((m) => (
                <div key={m.id} className="flex items-center justify-between bg-slate-950 p-2.5 rounded-xl text-xs border border-slate-800">
                  <div>
                    <span className="font-bold text-white">{m.name}</span>
                    <span className="text-[10px] text-amber-400 ml-2 font-mono">{formatINR(m.price)}</span>
                  </div>
                  <button
                    onClick={() => addToPosCart(m)}
                    disabled={m.availability === 'UNAVAILABLE'}
                    className="px-2.5 py-1 rounded bg-amber-500 text-slate-950 font-bold text-[10px] hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>

            {posCart.length > 0 && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-xs">
                <span className="font-bold text-slate-300">Selected Items ({posCart.length}):</span>
                {posCart.map((p, i) => (
                  <div key={i} className="flex justify-between">
                    <span>{p.item.name} × {p.qty}</span>
                    <span className="font-bold text-amber-400">{formatINR(p.item.price * p.qty)}</span>
                  </div>
                ))}
                <button
                  onClick={handleSubmitPosOrder}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs mt-2"
                >
                  Send Order to Kitchen KDS
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
