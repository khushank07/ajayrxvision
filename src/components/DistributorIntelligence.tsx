import React from 'react';
import { Truck, AlertCircle, Package, ShoppingCart, ArrowRight, Filter, Search } from 'lucide-react';
import { cn } from '../lib/utils';

const DistributorIntelligence: React.FC = () => {
  const distributors = [
    { id: '1', name: 'MedLife Distributors', stock: 85, shortage: ['RxCillin 500mg'], pending: 12, gaps: ['Northern Zone'] },
    { id: '2', name: 'HealthFirst Pharma', stock: 42, shortage: ['Vomit Stop', 'NeuroVision'], pending: 45, gaps: ['Mumbai Central', 'Pune East'] },
    { id: '3', name: 'Global Drug House', stock: 92, shortage: [], pending: 5, gaps: [] },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search distributors..." 
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm w-80 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {distributors.map((dist) => (
            <div key={dist.id} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/10",
                    dist.stock < 50 ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
                  )}>
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{dist.name}</h3>
                    <p className="text-sm font-medium text-slate-500">Active Distributor</p>
                  </div>
                </div>
                <div className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-bold tracking-wider",
                  dist.stock < 50 ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"
                )}>
                  {dist.stock}% STOCK
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-400">
                    <Package className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Shortage Items</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dist.shortage.length > 0 ? dist.shortage.map((item, i) => (
                      <span key={i} className="text-[10px] font-bold px-2 py-1 bg-red-50 text-red-600 rounded-lg border border-red-100">{item}</span>
                    )) : <span className="text-xs text-slate-400 font-medium italic">No shortages</span>}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-400">
                    <ShoppingCart className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Pending Orders</span>
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{dist.pending}</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-600">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-xs font-bold">{dist.gaps.length} Supply Gaps Detected</span>
                </div>
                <button className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                  Manage Supply <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-xl shadow-slate-900/30 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-4">Supply Chain AI</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Based on current prescription trends, we predict a shortage of <span className="text-white font-bold">RxCillin</span> in the <span className="text-white font-bold">Southern Zone</span> within 48 hours.
              </p>
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">Suggested Action</p>
                  <p className="text-sm text-slate-200">Reroute 500 units from MedLife to HealthFirst.</p>
                </div>
                <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all">
                  Execute Reroute
                </button>
              </div>
            </div>
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-6">Dead Stock Alerts</h3>
            <div className="space-y-4">
              {[
                { item: 'Cough-Relief 100ml', distributor: 'MedLife', value: '₹12,500', age: '120 days' },
                { item: 'Pain-Stop Gel', distributor: 'Global Drug', value: '₹8,900', age: '95 days' },
              ].map((alert, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{alert.item}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{alert.distributor} • {alert.age}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">{alert.value}</p>
                    <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mt-0.5">Liquidate</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistributorIntelligence;
