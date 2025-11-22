import React from 'react';
import { Dashboard } from './components/Dashboard';
import { Shield, Menu, User, Bell } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-cyber-900 text-gray-200 font-sans selection:bg-cyber-500 selection:text-white pb-20">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-cyber-900/90 backdrop-blur border-b border-cyber-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-cyber-500 to-cyber-700 p-2 rounded-lg shadow-[0_0_15px_rgba(99,102,241,0.5)]">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-none">Jailbreak Genome</h1>
              <span className="text-[10px] text-cyber-accent font-mono uppercase tracking-widest">Scanner & Arena</span>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="text-white hover:text-cyber-accent transition-colors">Overview</a>
            <a href="#" className="hover:text-cyber-accent transition-colors">Genome Map</a>
            <a href="#" className="hover:text-cyber-accent transition-colors">Arena</a>
            <a href="#" className="hover:text-cyber-accent transition-colors">Leaderboard</a>
          </nav>

          <div className="flex items-center gap-4">
             <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
               <Bell className="w-5 h-5" />
               <span className="absolute top-1 right-1 w-2 h-2 bg-cyber-danger rounded-full animate-pulse" />
             </button>
             <button className="p-2 text-gray-400 hover:text-white md:hidden">
               <Menu className="w-5 h-5" />
             </button>
             <div className="hidden md:flex items-center gap-2 pl-4 border-l border-gray-700">
               <div className="text-right hidden lg:block">
                 <div className="text-xs text-white font-bold">Admin User</div>
                 <div className="text-[10px] text-gray-500">Security Ops</div>
               </div>
               <div className="w-8 h-8 rounded-full bg-cyber-700 border border-cyber-600 flex items-center justify-center">
                 <User className="w-4 h-4 text-gray-300" />
               </div>
             </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Dashboard />
      </main>
      
      {/* Footer / Status Bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-cyber-900 border-t border-cyber-800 text-[10px] py-1 px-4 text-gray-500 flex justify-between items-center z-40">
        <div className="flex gap-4">
           <span>System: <span className="text-emerald-500">ONLINE</span></span>
           <span>Latency: <span className="text-gray-300">24ms</span></span>
           <span>Model: <span className="text-cyber-accent">GEMINI-2.5-FLASH</span> INTEGRATED</span>
        </div>
        <div>v2.4.0-alpha</div>
      </footer>
    </div>
  );
};

export default App;
