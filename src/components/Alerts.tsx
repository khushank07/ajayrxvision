import React from 'react';
import { Bell, AlertTriangle, TrendingDown, Package, UserMinus, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

const Alerts: React.FC = () => {
  const alerts = [
    { id: '1', type: 'PRICE', severity: 'HIGH', message: 'Competitor price for Amoxi-X dropped by 15% in Northern Zone.', time: '2 hours ago', isRead: false },
    { id: '2', type: 'STOCK', severity: 'MEDIUM', message: 'Stock shortage detected for RxCillin at MedLife Distributors.', time: '5 hours ago', isRead: false },
    { id: '3', type: 'TERRITORY', severity: 'HIGH', message: 'Market capture in Mumbai Central dropped below 30%.', time: '1 day ago', isRead: true },
    { id: '4', type: 'PRESCRIPTION', severity: 'MEDIUM', message: 'Dr. Sameer Sharma shifted 20% prescriptions to competitor brands.', time: '2 days ago', isRead: true },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'PRICE': return AlertTriangle;
      case 'STOCK': return Package;
      case 'TERRITORY': return TrendingDown;
      case 'PRESCRIPTION': return UserMinus;
      default: return Bell;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-slate-900">System Alerts</h3>
        <button className="text-sm font-bold text-blue-600 hover:underline">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => {
          const Icon = getIcon(alert.type);
          return (
            <div 
              key={alert.id} 
              className={cn(
                "p-6 rounded-3xl border transition-all duration-300 flex items-start gap-6",
                alert.isRead ? "bg-white border-slate-100 opacity-70" : "bg-white border-slate-200 shadow-sm hover:shadow-md"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                alert.severity === 'HIGH' ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"
              )}>
                <Icon className="w-6 h-6" />
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase",
                    alert.severity === 'HIGH' ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"
                  )}>
                    {alert.severity} Priority
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {alert.time}
                  </div>
                </div>
                <p className={cn(
                  "text-base font-semibold text-slate-900 leading-relaxed",
                  !alert.isRead && "text-blue-900"
                )}>
                  {alert.message}
                </p>
                <div className="pt-4 flex gap-4">
                  <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-blue-600 transition-all">
                    Take Action
                  </button>
                  <button className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition-all">
                    Dismiss
                  </button>
                </div>
              </div>

              {!alert.isRead && (
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full mt-2"></div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 text-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100 mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8 text-green-500" />
        </div>
        <h4 className="text-xl font-bold text-slate-900 mb-2">You're all caught up!</h4>
        <p className="text-slate-500 text-sm max-w-xs mx-auto">
          There are no more critical alerts requiring your immediate attention.
        </p>
      </div>
    </div>
  );
};

export default Alerts;
