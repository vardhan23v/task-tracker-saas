import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FilterBar = ({ search, setSearch, priority, setPriority, sort, setSort, searchRef }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const hasFilters = priority || sort !== 'newest';

  const clearAll = () => {
    setSearch('');
    setPriority('');
    setSort('newest');
    setShowAdvanced(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input
            ref={searchRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks... (Ctrl+K)"
            className="glass-input pl-10 pr-10"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Toggle Advanced Filters */}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`glass-button-secondary flex-shrink-0 ${hasFilters ? '!border-primary/50 !text-primary' : ''}`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="hidden sm:inline">Filters</span>
          {hasFilters && (
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          )}
        </button>

        {/* Sort */}
        <div className="relative flex-shrink-0">
          <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 pointer-events-none" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="glass-input pl-10 pr-4 appearance-none cursor-pointer min-w-[160px]"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="alphabetical">Alphabetical</option>
            <option value="recently_updated">Recently Updated</option>
          </select>
        </div>
      </div>

      {/* Advanced Filters Panel */}
      <AnimatePresence>
        {showAdvanced && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap gap-3 p-4 bg-slate-800/30 rounded-xl border border-slate-700/40">
              <div>
                <label className="text-xs text-slate-500 mb-1 block font-medium">Priority</label>
                <div className="flex gap-2 flex-wrap">
                  {['', 'Low', 'Medium', 'High', 'Urgent'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPriority(p)}
                      className={`px-3 py-1.5 text-xs rounded-full border transition-all font-medium
                        ${priority === p 
                          ? 'bg-primary/20 text-primary border-primary/50' 
                          : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:border-slate-500 hover:text-white'}`}
                    >
                      {p || 'All'}
                    </button>
                  ))}
                </div>
              </div>

              {hasFilters && (
                <button onClick={clearAll} className="text-xs text-red-400 hover:text-red-300 transition-colors ml-auto self-end">
                  Clear All Filters
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FilterBar;
