import React from 'react';
import { 
  LayoutDashboard, 
  Pill, 
  MapPin, 
  UserRound, 
  Truck, 
  Lightbulb, 
  Bell, 
  FileText, 
  Settings,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: 'ADMIN' | 'MANAGER' | 'REP';
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, role, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'MANAGER', 'REP'] },
    { id: 'drugs', label: 'Drug Intelligence', icon: Pill, roles: ['ADMIN', 'MANAGER'] },
    { id: 'territories', label: 'Territory Analytics', icon: MapPin, roles: ['ADMIN', 'MANAGER'] },
    { id: 'doctors', label: 'Doctor Database', icon: UserRound, roles: ['ADMIN', 'MANAGER', 'REP'] },
    { id: 'distributors', label: 'Distributors', icon: Truck, roles: ['ADMIN', 'MANAGER'] },
    { id: 'ai-insights', label: 'AI Action Center', icon: Lightbulb, roles: ['ADMIN', 'MANAGER', 'REP'] },
    { id: 'reports', label: 'Visit Reports', icon: FileText, roles: ['REP', 'MANAGER', 'ADMIN'] },
    { id: 'users', label: 'User Management', icon: UserRound, roles: ['ADMIN'] },
    { id: 'alerts', label: 'Alerts', icon: Bell, roles: ['ADMIN', 'MANAGER', 'REP'] },
    { id: 'settings', label: 'Settings', icon: Settings, roles: ['ADMIN', 'MANAGER', 'REP'] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  return (
    <div className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col sticky top-0">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Pill className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">AjayRxVision</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group",
              activeTab === item.id 
                ? "bg-blue-50 text-blue-600" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon className={cn(
                "w-5 h-5",
                activeTab === item.id ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"
              )} />
              <span className="font-medium text-sm">{item.label}</span>
            </div>
            {activeTab === item.id && <ChevronRight className="w-4 h-4" />}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
