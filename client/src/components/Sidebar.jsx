import { motion } from 'framer-motion';
import { 
  LayoutDashboard, ListTodo, CheckCircle2, Clock, Archive, 
  AlertCircle, Briefcase, User, BookOpen, ShoppingCart, 
  Heart, DollarSign, MoreHorizontal, ChevronLeft, ChevronRight,
  Download, Keyboard
} from 'lucide-react';
import { useState } from 'react';

const categories = [
  { name: 'All', icon: <ListTodo className="w-4 h-4" />, color: 'text-slate-300' },
  { name: 'Work', icon: <Briefcase className="w-4 h-4" />, color: 'text-blue-400' },
  { name: 'Personal', icon: <User className="w-4 h-4" />, color: 'text-purple-400' },
  { name: 'Study', icon: <BookOpen className="w-4 h-4" />, color: 'text-cyan-400' },
  { name: 'Shopping', icon: <ShoppingCart className="w-4 h-4" />, color: 'text-amber-400' },
  { name: 'Health', icon: <Heart className="w-4 h-4" />, color: 'text-rose-400' },
  { name: 'Finance', icon: <DollarSign className="w-4 h-4" />, color: 'text-emerald-400' },
  { name: 'Others', icon: <MoreHorizontal className="w-4 h-4" />, color: 'text-slate-400' },
];

const statusFilters = [
  { name: 'All Tasks', icon: <LayoutDashboard className="w-4 h-4" />, value: '', color: 'text-slate-300' },
  { name: 'Pending', icon: <Clock className="w-4 h-4" />, value: 'Pending', color: 'text-yellow-400' },
  { name: 'In Progress', icon: <AlertCircle className="w-4 h-4" />, value: 'In Progress', color: 'text-blue-400' },
  { name: 'Completed', icon: <CheckCircle2 className="w-4 h-4" />, value: 'Completed', color: 'text-green-400' },
  { name: 'Archived', icon: <Archive className="w-4 h-4" />, value: 'Archived', color: 'text-purple-400' },
];

const Sidebar = ({ activeStatus, setActiveStatus, activeCategory, setActiveCategory, taskCounts, onExportCSV, collapsed, setCollapsed }) => {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={`${collapsed ? 'w-16' : 'w-64'} flex-shrink-0 hidden lg:flex flex-col gap-1 transition-all duration-300`}
    >
      <div className="glass-panel p-3 flex flex-col gap-1">
        <div className="flex items-center justify-between mb-2 px-2">
          {!collapsed && <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Status</span>}
          <button 
            onClick={() => setCollapsed(!collapsed)} 
            className="p-1 hover:bg-slate-700/50 rounded text-slate-400 hover:text-white transition-colors ml-auto"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
        {statusFilters.map((filter) => {
          const count = filter.value === '' 
            ? taskCounts.total 
            : taskCounts[filter.value] || 0;
          return (
            <button
              key={filter.name}
              onClick={() => setActiveStatus(filter.value)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group w-full text-left
                ${activeStatus === filter.value 
                  ? 'bg-primary/20 text-primary border border-primary/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              title={collapsed ? filter.name : undefined}
            >
              <span className={`${filter.color} group-hover:scale-110 transition-transform`}>{filter.icon}</span>
              {!collapsed && (
                <>
                  <span className="flex-1">{filter.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${activeStatus === filter.value ? 'bg-primary/30 text-primary' : 'bg-slate-800 text-slate-500'}`}>
                    {count}
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>

      <div className="glass-panel p-3 flex flex-col gap-1 mt-2">
        {!collapsed && <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-2 mb-2">Categories</span>}
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(cat.name === 'All' ? '' : cat.name)}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 group w-full text-left
              ${(cat.name === 'All' ? '' : cat.name) === activeCategory
                ? 'bg-slate-700/60 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            title={collapsed ? cat.name : undefined}
          >
            <span className={`${cat.color} group-hover:scale-110 transition-transform`}>{cat.icon}</span>
            {!collapsed && <span className="flex-1">{cat.name}</span>}
          </button>
        ))}
      </div>

      {!collapsed && (
        <div className="glass-panel p-3 mt-2 flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-2 mb-2">Actions</span>
          <button 
            onClick={onExportCSV}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800/40 transition-all w-full text-left"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export CSV</span>
          </button>
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-500">
            <Keyboard className="w-4 h-4" />
            <span className="text-xs">Ctrl+N New · Ctrl+K Search</span>
          </div>
        </div>
      )}
    </motion.aside>
  );
};

export default Sidebar;
