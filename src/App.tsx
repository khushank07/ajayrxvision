import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import DrugIntelligence from './components/DrugIntelligence';
import TerritoryAnalytics from './components/TerritoryAnalytics';
import DoctorDatabase from './components/DoctorDatabase';
import DistributorIntelligence from './components/DistributorIntelligence';
import AIActionCenter from './components/AIActionCenter';
import VisitReportForm from './components/VisitReportForm';
import ReportsList from './components/ReportsList';
import UserManagement from './components/UserManagement';
import Alerts from './components/Alerts';
import Settings from './components/Settings';
import LandingPage from './components/LandingPage';
import Auth from './components/Auth';
import { Toaster } from 'sonner';
import { UserRole } from './types';

type AppState = 'LANDING' | 'AUTH' | 'DASHBOARD';

export default function App() {
  const [appState, setAppState] = useState<AppState>('LANDING');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<{ name: string; role: UserRole; uid: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (requestedRole: UserRole) => {
    // Simple demo login
    const demoNames = {
      'ADMIN': 'Admin User',
      'MANAGER': 'Regional Manager',
      'REP': 'Medical Rep'
    };
    
    setUser({
      name: demoNames[requestedRole],
      role: requestedRole,
      uid: 'demo-user-id'
    });
    setAppState('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    setAppState('LANDING');
    setActiveTab('dashboard');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'drugs': return <DrugIntelligence />;
      case 'territories': return <TerritoryAnalytics />;
      case 'doctors': return <DoctorDatabase />;
      case 'distributors': return <DistributorIntelligence />;
      case 'ai-insights': return <AIActionCenter />;
      case 'reports': return user?.role === 'REP' ? <VisitReportForm /> : <ReportsList />;
      case 'users': return <UserManagement />;
      case 'alerts': return <Alerts />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium animate-pulse">Initializing Intelligence Engine...</p>
        </div>
      </div>
    );
  }

  if (appState === 'LANDING') {
    return <LandingPage onStart={() => setAppState('AUTH')} />;
  }

  if (appState === 'AUTH') {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Toaster position="top-right" />
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        role={user?.role || 'REP'} 
        onLogout={handleLogout}
      />
      
      <main className="flex-1 flex flex-col min-w-0">
        <Header 
          title={activeTab} 
          userName={user?.name || 'User'} 
          userRole={user?.role || 'REP'} 
        />
        
        <div className="p-8 overflow-y-auto flex-1">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}
