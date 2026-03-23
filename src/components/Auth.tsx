import React, { useState } from 'react';
import { Pill, Mail, Lock, ArrowRight, User, ShieldCheck, Activity } from 'lucide-react';
import { motion } from 'motion/react';

const Auth: React.FC<{ onLogin: (role: 'ADMIN' | 'MANAGER' | 'REP') => void }> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<'ADMIN' | 'MANAGER' | 'REP'>('REP');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:block space-y-12"
        >
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Pill className="text-white w-6 h-6" />
            </div>
            <span className="text-3xl font-bold tracking-tight text-slate-900">AjayRxVision</span>
          </div>
          <h2 className="text-5xl font-bold text-slate-900 leading-tight">
            The Intelligence Platform for <span className="text-blue-600">Pharma Sales.</span>
          </h2>
          <div className="space-y-6">
            {[
              { icon: ShieldCheck, title: 'Role-Based Access', desc: 'Secure dashboards for Admin, Manager, and Reps.' },
              { icon: Activity, title: 'Real-Time Insights', desc: 'Track competitor pricing and territory capture.' },
              { icon: User, title: 'Doctor Database', desc: 'Monitor prescription trends and visit frequency.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                  <item.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-10 rounded-[40px] shadow-2xl border border-slate-100"
        >
          <div className="mb-10">
            <h3 className="text-3xl font-bold text-slate-900 mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h3>
            <p className="text-slate-500 font-medium">Enter your credentials to access the intelligence engine.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl mb-6">
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Demo Credentials</p>
              <p className="text-xs text-blue-500 leading-relaxed">
                Use any email and password. Select a role below to see different dashboard perspectives.
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Role (Demo Only)</label>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              >
                <option value="REP">Medical Representative</option>
                <option value="MANAGER">Sales Manager</option>
                <option value="ADMIN">Administrator</option>
              </select>
            </div>

            <button 
              type="submit"
              className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 flex items-center justify-center gap-3 group"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-slate-100 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors"
            >
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Auth;
