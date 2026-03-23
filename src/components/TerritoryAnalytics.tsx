import React from 'react';
import { MapPin, TrendingUp, TrendingDown, Users, Activity, ChevronRight, Filter, Search } from 'lucide-react';
import { cn } from '../lib/utils';

const TerritoryAnalytics: React.FC = () => {
  const territories = [
    { id: '1', city: 'Mumbai', zone: 'Central', doctorCount: 450, sales: '$45,200', capture: 68, performance: 'STRONG' },
    { id: '2', city: 'Pune', zone: 'East', doctorCount: 280, sales: '$12,400', capture: 32, performance: 'OPPORTUNITY' },
    { id: '3', city: 'Delhi', zone: 'South', doctorCount: 520, sales: '$8,900', capture: 12, performance: 'WEAK' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search territories..." 
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm w-80 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {territories.map((territory) => (
            <div key={territory.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/10",
                    territory.performance === 'STRONG' ? "bg-green-50 text-green-600" : 
                    territory.performance === 'OPPORTUNITY' ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
                  )}>
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{territory.city}</h3>
                    <p className="text-sm font-medium text-slate-500">{territory.zone} Zone</p>
                  </div>
                </div>
                <div className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-bold tracking-wider",
                  territory.performance === 'STRONG' ? "bg-green-50 text-green-600" : 
                  territory.performance === 'OPPORTUNITY' ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
                )}>
                  {territory.performance}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Doctor Coverage</p>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span className="text-lg font-bold text-slate-900">{territory.doctorCount}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sales Volume</p>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-slate-400" />
                    <span className="text-lg font-bold text-slate-900">{territory.sales}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Market Capture</p>
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-slate-400" />
                    <span className="text-lg font-bold text-slate-900">{territory.capture}%</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex-1 max-w-md h-2 bg-slate-100 rounded-full overflow-hidden mr-8">
                  <div className={cn(
                    "h-full rounded-full transition-all duration-1000",
                    territory.performance === 'STRONG' ? "bg-green-500" : 
                    territory.performance === 'OPPORTUNITY' ? "bg-amber-500" : "bg-red-500"
                  )} style={{ width: `${territory.capture}%` }}></div>
                </div>
                <button className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                  View Heatmap <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm h-fit sticky top-24">
          <h3 className="font-bold text-slate-900 mb-8">Zone Performance Comparison</h3>
          <div className="space-y-8">
            {[
              { zone: 'North', performance: 85, color: 'bg-green-500' },
              { zone: 'South', performance: 45, color: 'bg-amber-500' },
              { zone: 'East', performance: 32, color: 'bg-red-500' },
              { zone: 'West', performance: 65, color: 'bg-blue-500' },
            ].map((zone, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
                  <span>{zone.zone}</span>
                  <span>{zone.performance}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", zone.color)} style={{ width: `${zone.performance}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <h4 className="text-sm font-bold text-slate-900 mb-2">Expansion Opportunity</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              The Southern zone shows a 25% increase in doctor potential but low drug availability.
            </p>
            <button className="mt-4 w-full py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition-all">
              View Expansion Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TerritoryAnalytics;
