import React, { useState } from 'react';
import { Plus, Search, Filter, ArrowRight, TrendingUp, TrendingDown, AlertCircle, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

const DrugIntelligence: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);

  const drugs = [
    { id: '1', name: 'RxCillin 500mg', mrp: 450, ptr: 320, pts: 280, competitor: 'Amoxi-X', compMrp: 420, status: 'HIGHER' },
    { id: '2', name: 'AjayVomit Stop', mrp: 120, ptr: 85, pts: 72, competitor: 'Vomi-Nil', compMrp: 135, status: 'LOWER' },
    { id: '3', name: 'NeuroVision Plus', mrp: 850, ptr: 610, pts: 540, competitor: 'Brain-Boost', compMrp: 850, status: 'EQUAL' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search drugs..." 
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm w-80 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <Filter className="w-5 h-5" />
          </button>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20"
        >
          <Plus className="w-5 h-5" />
          Add New Drug
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {drugs.map((drug) => (
            <div key={drug.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{drug.name}</h3>
                  <p className="text-sm text-slate-500">vs {drug.competitor}</p>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5",
                  drug.status === 'HIGHER' ? "bg-red-50 text-red-600" : 
                  drug.status === 'LOWER' ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"
                )}>
                  {drug.status === 'HIGHER' ? <TrendingUp className="w-3 h-3" /> : 
                   drug.status === 'LOWER' ? <TrendingDown className="w-3 h-3" /> : <Activity className="w-3 h-3" />}
                  Price {drug.status}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">MRP</p>
                  <p className="text-lg font-bold text-slate-900">₹{drug.mrp}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">PTR</p>
                  <p className="text-lg font-bold text-slate-900">₹{drug.ptr}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">PTS</p>
                  <p className="text-lg font-bold text-slate-900">₹{drug.pts}</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Comp. MRP</p>
                  <p className="text-lg font-bold text-blue-900">₹{drug.compMrp}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex gap-6">
                  <div className="text-xs">
                    <span className="text-slate-400">Retailer Margin: </span>
                    <span className="font-bold text-slate-700">20%</span>
                  </div>
                  <div className="text-xs">
                    <span className="text-slate-400">Distributor Margin: </span>
                    <span className="font-bold text-slate-700">10%</span>
                  </div>
                </div>
                <button className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                  View Full Analysis <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-blue-600 p-8 rounded-3xl text-white shadow-xl shadow-blue-500/30 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Price Intelligence AI</h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Our AI engine has detected 3 drugs with pricing risks in the Northern Territory.
              </p>
              <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all">
                Generate Recommendations
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              Risk Indicators
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100">
                <span className="text-xs font-bold text-red-700">High MRP Risk</span>
                <span className="text-xs font-bold text-red-900">2 Drugs</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-amber-50 rounded-xl border border-amber-100">
                <span className="text-xs font-bold text-amber-700">Margin Squeeze</span>
                <span className="text-xs font-bold text-amber-900">5 Drugs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrugIntelligence;
