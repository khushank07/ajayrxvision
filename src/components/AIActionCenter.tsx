import React from 'react';
import { Lightbulb, ArrowRight, TrendingUp, UserPlus, MapPin, AlertCircle, CheckCircle2, Pill, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

const AIActionCenter: React.FC = () => {
  const recommendations = [
    { id: '1', type: 'PRICE', message: 'Competitor Amoxi-X has dropped price by 10% in Northern Zone. Consider 5% PTR correction for RxCillin.', priority: 'HIGH', action: 'Update Price' },
    { id: '2', type: 'VISIT', message: 'Dr. Sameer Sharma has increased prescriptions for competitor brands. Schedule an urgent visit with samples.', priority: 'HIGH', action: 'Schedule Visit' },
    { id: '3', type: 'EXPANSION', message: 'Pune East territory shows 15% growth potential for Pediatric segment. Expand doctor coverage by 10.', priority: 'MEDIUM', action: 'View Plan' },
    { id: '4', type: 'STOCK', message: 'MedLife Distributors stock level for AjayVomit Stop is below 20%. Trigger auto-replenishment.', priority: 'HIGH', action: 'Replenish Stock' },
    { id: '5', type: 'SAMPLE', message: 'NeuroVision Plus sample distribution is low in Delhi South. Recommend 50 units for Dr. Rahul Mehta.', priority: 'LOW', action: 'Distribute Samples' },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'PRICE': return Pill;
      case 'VISIT': return UserPlus;
      case 'EXPANSION': return MapPin;
      case 'STOCK': return AlertCircle;
      default: return Lightbulb;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-10 rounded-[40px] text-white shadow-2xl shadow-blue-500/30 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-100">AI Sales Recommendation Engine</span>
          </div>
          <h2 className="text-4xl font-bold mb-4 leading-tight">Increase your market share with AI-powered insights.</h2>
          <p className="text-blue-100 text-lg leading-relaxed opacity-90">
            Our engine analyzes real-time prescription trends, competitor pricing, and territory performance to generate actionable strategies.
          </p>
        </div>
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 opacity-20">
          <Activity className="w-40 h-40" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((rec) => {
          const Icon = getIcon(rec.type);
          return (
            <div key={rec.id} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center",
                    rec.priority === 'HIGH' ? "bg-red-50 text-red-600" : 
                    rec.priority === 'MEDIUM' ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"
                  )}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold px-3 py-1 rounded-full tracking-wider uppercase",
                    rec.priority === 'HIGH' ? "bg-red-50 text-red-600" : 
                    rec.priority === 'MEDIUM' ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"
                  )}>
                    {rec.priority} Priority
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">{rec.type} Suggestion</h4>
                <p className="text-slate-700 font-medium leading-relaxed mb-8">
                  {rec.message}
                </p>
              </div>
              <button className="w-full py-3.5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-blue-500/20">
                {rec.action}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-50 p-8 rounded-[32px] border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-900">Weekly Performance Summary</h4>
            <p className="text-slate-500 text-sm">You have completed 85% of recommended actions this week.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="text-center px-6 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-2xl font-bold text-slate-900">24</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Actions Taken</p>
          </div>
          <div className="text-center px-6 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-2xl font-bold text-slate-900">4</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pending</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIActionCenter;
