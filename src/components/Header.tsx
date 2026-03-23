import React from 'react';
import { Search, Bell, User, ChevronDown } from 'lucide-react';

interface HeaderProps {
  title: string;
  userName: string;
  userRole: string;
}

const Header: React.FC<HeaderProps> = ({ title, userName, userRole }) => {
  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between">
      <h1 className="text-xl font-semibold text-slate-900 capitalize">{title.replace('-', ' ')}</h1>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search analytics..." 
            className="pl-10 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 rounded-full text-sm w-64 transition-all outline-none"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          
          <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>

          <button className="flex items-center gap-3 hover:bg-slate-50 p-1.5 rounded-lg transition-all">
            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
              <User className="w-5 h-5 text-slate-500" />
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-xs font-semibold text-slate-900 leading-none">{userName}</p>
              <p className="text-[10px] text-slate-500 font-medium mt-1 uppercase tracking-wider">{userRole}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
