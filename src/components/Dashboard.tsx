import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  Activity,
  AlertTriangle
} from 'lucide-react';

const data = [
  { name: 'Jan', sales: 4000, competitor: 2400 },
  { name: 'Feb', sales: 3000, competitor: 1398 },
  { name: 'Mar', sales: 2000, competitor: 9800 },
  { name: 'Apr', sales: 2780, competitor: 3908 },
  { name: 'May', sales: 1890, competitor: 4800 },
  { name: 'Jun', sales: 2390, competitor: 3800 },
];

const pieData = [
  { name: 'AjayRx', value: 45 },
  { name: 'Competitor A', value: 30 },
  { name: 'Competitor B', value: 15 },
  { name: 'Others', value: 10 },
];

const COLORS = ['#3b82f6', '#94a3b8', '#cbd5e1', '#f1f5f9'];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Sales', value: '$124,500', icon: DollarSign, trend: '+12.5%', trendUp: true },
          { label: 'Territory Capture', value: '45.2%', icon: Activity, trend: '+2.1%', trendUp: true },
          { label: 'Active Doctors', value: '1,240', icon: Users, trend: '-0.5%', trendUp: false },
          { label: 'Price Alerts', value: '12', icon: AlertTriangle, trend: 'High Priority', trendUp: false, color: 'text-red-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-slate-50 rounded-lg">
                <stat.icon className={stat.color || "text-blue-600"} />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trendUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900">Sales Performance vs Competitors</h3>
            <div className="flex gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                <span>AjayRx</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
                <span>Competitors</span>
              </div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="competitor" stroke="#cbd5e1" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-8">Market Share Distribution</h3>
          <div className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-bold text-slate-900">45%</span>
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Dominance</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Top Drugs & Low Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Top Performing Drugs</h3>
          <div className="space-y-6">
            {[
              { name: 'RxCillin 500mg', sales: '$45,000', growth: '+15%', progress: 85 },
              { name: 'AjayVomit Stop', sales: '$32,000', growth: '+8%', progress: 65 },
              { name: 'NeuroVision Plus', sales: '$28,500', growth: '+22%', progress: 45 },
            ].map((drug, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-slate-700">{drug.name}</span>
                  <div className="flex gap-4">
                    <span className="text-slate-500">{drug.sales}</span>
                    <span className="text-green-600 font-bold">{drug.growth}</span>
                  </div>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${drug.progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Low Performance Alerts</h3>
          <div className="space-y-4">
            {[
              { zone: 'Northern Zone', reason: 'Competitor Price Cut', severity: 'High' },
              { zone: 'Mumbai Central', reason: 'Stock Shortage', severity: 'Medium' },
              { zone: 'Pune East', reason: 'Doctor Shift', severity: 'Medium' },
            ].map((alert, i) => (
              <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 ${alert.severity === 'High' ? 'bg-red-500' : 'bg-amber-500'}`}></div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{alert.zone}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{alert.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
