import React from 'react';
import { UserRound, MapPin, Activity, Calendar, Star, Search, Filter, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

const DoctorDatabase: React.FC = () => {
  const doctors = [
    { id: '1', name: 'Dr. Sameer Sharma', specialization: 'Cardiologist', location: 'Mumbai Central', potential: 92, brands: ['RxCillin', 'HeartGuard'], frequency: 'WEEKLY', lastVisit: '2 days ago' },
    { id: '2', name: 'Dr. Anjali Verma', specialization: 'Pediatrician', location: 'Pune East', potential: 78, brands: ['Vomit Stop', 'KidneyCare'], frequency: 'BI-WEEKLY', lastVisit: '1 week ago' },
    { id: '3', name: 'Dr. Rahul Mehta', specialization: 'Neurologist', location: 'Delhi South', potential: 85, brands: ['NeuroVision'], frequency: 'WEEKLY', lastVisit: 'Today' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search doctors..." 
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm w-80 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <Filter className="w-5 h-5" />
          </button>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
          <Plus className="w-5 h-5" />
          Add New Doctor
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doc) => (
          <div key={doc.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="flex items-start justify-between mb-6">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                <UserRound className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold">{doc.potential}</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Potential</span>
              </div>
            </div>

            <div className="space-y-1 mb-6">
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{doc.name}</h3>
              <p className="text-sm font-medium text-slate-500">{doc.specialization}</p>
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-slate-600">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-sm">{doc.location}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Activity className="w-4 h-4 text-slate-400" />
                <div className="flex gap-2">
                  {doc.brands.map((brand, i) => (
                    <span key={i} className="text-xs font-bold px-2 py-0.5 bg-slate-100 rounded-full">{brand}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-sm">Last visit: <span className="font-bold text-slate-900">{doc.lastVisit}</span></span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <div className={cn(
                "px-3 py-1 rounded-full text-[10px] font-bold tracking-wider",
                doc.frequency === 'WEEKLY' ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"
              )}>
                {doc.frequency} VISIT
              </div>
              <button className="text-blue-600 text-sm font-bold hover:underline">
                View History
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorDatabase;
