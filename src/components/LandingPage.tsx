import React from 'react';
import { Pill, TrendingUp, ShieldCheck, Activity, ArrowRight, CheckCircle2, Globe, BarChart3, Users2 } from 'lucide-react';
import { motion } from 'motion/react';

const LandingPage: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Navigation */}
      <nav className="h-20 px-8 flex items-center justify-between sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Pill className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">AjayRxVision</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-sm font-semibold text-slate-600">
          <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
          <a href="#analytics" className="hover:text-blue-600 transition-colors">Analytics</a>
          <a href="#security" className="hover:text-blue-600 transition-colors">Security</a>
          <button 
            onClick={onStart}
            className="px-6 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-slate-900/10"
          >
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-widest border border-blue-100">
              <Activity className="w-4 h-4" />
              Next-Gen Pharma Intelligence
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight">
              Master the Market with <span className="text-blue-600">Pharma AI.</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-lg">
              AjayRxVision provides real-time drug price analytics, competitor intelligence, and AI-powered sales strategies to increase your market share.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={onStart}
                className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/40 flex items-center justify-center gap-3 group"
              >
                Start Intelligence Analysis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                Watch Demo
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white p-4 rounded-[40px] shadow-2xl border border-slate-100 relative z-10">
              <img 
                src="https://picsum.photos/seed/pharma/1200/800?blur=1" 
                alt="Dashboard Preview" 
                className="rounded-[32px] w-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4 animate-bounce-slow">
                <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="text-green-600 w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Market Capture</p>
                  <p className="text-2xl font-bold text-slate-900">+12.5%</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-white px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
            <h2 className="text-4xl font-bold text-slate-900">Intelligence Modules</h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Our comprehensive suite of tools helps pharmaceutical sales teams stay ahead of the competition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { title: 'Drug Price Engine', desc: 'Real-time MRP, PTR, and PTS comparison with competitor drugs.', icon: BarChart3 },
              { title: 'Territory Analytics', desc: 'Zone-based performance tracking and market capture heatmaps.', icon: Globe },
              { title: 'Doctor Intelligence', desc: 'Prescription trend tracking and potential score analysis.', icon: Users2 },
              { title: 'AI Recommendations', desc: 'Automated sales strategies and visit suggestions.', icon: Activity },
              { title: 'Distributor Stock', desc: 'Stock level monitoring and supply gap intelligence.', icon: ShieldCheck },
              { title: 'MR Data Entry', desc: 'Mobile-first visit reporting and sample distribution tracking.', icon: Pill },
            ].map((feature, i) => (
              <div key={i} className="p-10 rounded-[32px] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Pill className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">AjayRxVision</span>
          </div>
          <p className="text-slate-400 text-sm font-medium">Made by Khushank</p>
          <div className="flex gap-8 text-slate-400 text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
