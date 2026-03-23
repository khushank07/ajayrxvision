import React, { useState } from 'react';
import { UserRound, MapPin, Activity, Calendar, Camera, Plus, Trash2, Save, Send } from 'lucide-react';
import { cn } from '../lib/utils';

const VisitReportForm: React.FC = () => {
  const [samples, setSamples] = useState([{ drugId: '', quantity: 0 }]);
  const [orders, setOrders] = useState([{ drugId: '', quantity: 0 }]);

  const addSample = () => setSamples([...samples, { drugId: '', quantity: 0 }]);
  const addOrder = () => setOrders([...orders, { drugId: '', quantity: 0 }]);

  const removeSample = (index: number) => setSamples(samples.filter((_, i) => i !== index));
  const removeOrder = (index: number) => setOrders(orders.filter((_, i) => i !== index));

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
          <Calendar className="w-6 h-6 text-blue-600" />
          New Visit Report
        </h3>

        <form className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Doctor</label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                <option>Dr. Sameer Sharma</option>
                <option>Dr. Anjali Verma</option>
                <option>Dr. Rahul Mehta</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Visit Date</label>
              <input type="date" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Samples Distributed</label>
              <button type="button" onClick={addSample} className="text-blue-600 text-xs font-bold flex items-center gap-1 hover:underline">
                <Plus className="w-4 h-4" /> Add Item
              </button>
            </div>
            <div className="space-y-3">
              {samples.map((_, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <select className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                    <option>Select Drug</option>
                    <option>RxCillin 500mg</option>
                    <option>AjayVomit Stop</option>
                  </select>
                  <input type="number" placeholder="Qty" className="w-24 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  <button type="button" onClick={() => removeSample(i)} className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Orders Collected</label>
              <button type="button" onClick={addOrder} className="text-blue-600 text-xs font-bold flex items-center gap-1 hover:underline">
                <Plus className="w-4 h-4" /> Add Item
              </button>
            </div>
            <div className="space-y-3">
              {orders.map((_, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <select className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                    <option>Select Drug</option>
                    <option>RxCillin 500mg</option>
                    <option>AjayVomit Stop</option>
                  </select>
                  <input type="number" placeholder="Qty" className="w-24 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  <button type="button" onClick={() => removeOrder(i)} className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Observations & Competitor Movement</label>
            <textarea 
              rows={4} 
              placeholder="Enter notes about doctor feedback, competitor activity, etc."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            ></textarea>
          </div>

          <div className="flex items-center gap-4 pt-8">
            <button type="button" className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
              <Save className="w-5 h-5" />
              Save Draft
            </button>
            <button type="submit" className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 flex items-center justify-center gap-2">
              <Send className="w-5 h-5" />
              Submit Report
            </button>
          </div>
        </form>
      </div>

      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <MapPin className="text-white w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-blue-900">Geo-tagging Active</p>
            <p className="text-xs text-blue-600">Location: Mumbai Central (19.0760° N, 72.8777° E)</p>
          </div>
        </div>
        <button className="text-xs font-bold text-blue-700 hover:underline">Update Location</button>
      </div>
    </div>
  );
};

export default VisitReportForm;
