import { Bell, User, Gem, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [time, setTime] = useState(new Date());
  const { user, logout } = useAuth();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const greeting = () => {
    const hour = time.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-panel mx-4 mt-4 px-6 py-4 flex items-center justify-between sticky top-4 z-50"
    >
      {/* Logo & Brand */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Gem className="w-5 h-5 text-white" />
        </div>
        <div className="hidden sm:block">
          <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-400">
            Task Tracker
          </h1>
          <p className="text-xs text-slate-500 -mt-0.5">{greeting()} ✨</p>
        </div>
      </div>

      {/* Date & Time */}
      <div className="hidden md:block text-center">
        <p className="text-sm font-medium text-slate-300">
          {time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <p className="text-xs text-slate-500">
          {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button className="p-2.5 hover:bg-slate-700/50 rounded-xl transition-colors text-slate-400 hover:text-white relative group">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900 group-hover:animate-ping" />
        </button>

        <div className="w-px h-6 bg-slate-700 mx-1" />

        {user ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 p-1.5 pr-3 bg-slate-800/30 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                <span className="text-sm font-bold text-white">{user.name.charAt(0).toUpperCase()}</span>
              </div>
              <span className="text-sm font-medium text-slate-300 hidden sm:inline">{user.name}</span>
            </div>
            <button 
              onClick={logout}
              className="p-2 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-lg transition-colors flex items-center gap-1"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 p-1.5 pr-3 bg-slate-800/30 rounded-xl">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-slate-300 hidden sm:inline">Guest</span>
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
