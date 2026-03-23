import React from 'react';
import { Download, FileJson, FileSpreadsheet, ExternalLink, Shield, Database, Globe } from 'lucide-react';

const Settings: React.FC = () => {
  const exportData = (format: 'CSV' | 'EXCEL' | 'JSON') => {
    console.log(`Exporting data in ${format} format...`);
    // Placeholder for actual export logic
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
          <Database className="w-6 h-6 text-blue-600" />
          Data Export & Power BI Integration
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <button 
            onClick={() => exportData('CSV')}
            className="p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-blue-50 hover:border-blue-100 transition-all group text-left"
          >
            <Download className="w-8 h-8 text-slate-400 group-hover:text-blue-600 mb-4" />
            <p className="font-bold text-slate-900">Export CSV</p>
            <p className="text-xs text-slate-500 mt-1">Compatible with Excel & Power BI</p>
          </button>
          
          <button 
            onClick={() => exportData('EXCEL')}
            className="p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-green-50 hover:border-green-100 transition-all group text-left"
          >
            <FileSpreadsheet className="w-8 h-8 text-slate-400 group-hover:text-green-600 mb-4" />
            <p className="font-bold text-slate-900">Export Excel</p>
            <p className="text-xs text-slate-500 mt-1">Full dataset with formatting</p>
          </button>

          <button 
            onClick={() => exportData('JSON')}
            className="p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-amber-50 hover:border-amber-100 transition-all group text-left"
          >
            <FileJson className="w-8 h-8 text-slate-400 group-hover:text-amber-600 mb-4" />
            <p className="font-bold text-slate-900">Export JSON</p>
            <p className="text-xs text-slate-500 mt-1">For custom API integrations</p>
          </button>
        </div>

        <div className="p-8 bg-blue-600 rounded-3xl text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                <ExternalLink className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-bold">Power BI Embedded Analytics</h4>
            </div>
            <p className="text-blue-100 mb-8 max-w-lg leading-relaxed">
              Connect your AjayRxVision dataset directly to Power BI for advanced visualization and executive reporting.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all">
                Copy API Endpoint
              </button>
              <button className="px-6 py-3 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800 transition-all">
                View Documentation
              </button>
            </div>
          </div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Security & Access
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div>
                <p className="text-sm font-bold text-slate-900">Two-Factor Auth</p>
                <p className="text-xs text-slate-500">Add an extra layer of security</p>
              </div>
              <div className="w-12 h-6 bg-blue-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div>
                <p className="text-sm font-bold text-slate-900">Session Timeout</p>
                <p className="text-xs text-slate-500">Auto-logout after 30 mins</p>
              </div>
              <div className="w-12 h-6 bg-slate-200 rounded-full relative">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Regional Settings
          </h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Primary Currency</label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none">
                <option>INR (₹)</option>
                <option>USD ($)</option>
                <option>EUR (€)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Time Zone</label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none">
                <option>(GMT+05:30) Mumbai, Kolkata</option>
                <option>(GMT+00:00) London</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
