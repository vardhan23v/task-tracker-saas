import { motion } from 'framer-motion';

const ProgressBar = ({ completed, total }) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const getColor = () => {
    if (percentage >= 80) return 'from-emerald-500 to-green-400';
    if (percentage >= 50) return 'from-blue-500 to-cyan-400';
    if (percentage >= 25) return 'from-amber-500 to-yellow-400';
    return 'from-rose-500 to-orange-400';
  };

  return (
    <div className="glass-panel p-6">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h3 className="font-semibold text-white">Overall Progress</h3>
          <p className="text-sm text-slate-400">{completed} of {total} tasks completed</p>
        </div>
        <motion.div
          key={percentage}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${getColor()}`}
        >
          {percentage}%
        </motion.div>
      </div>

      <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
          className={`h-full rounded-full bg-gradient-to-r ${getColor()} shadow-lg relative`}
        >
          <div className="absolute inset-0 rounded-full bg-white/20 animate-pulse" />
        </motion.div>
      </div>

      {/* Mini breakdown */}
      <div className="flex gap-4 mt-4 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-yellow-400" />
          Pending
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-400" />
          In Progress
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          Completed
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-purple-400" />
          Archived
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
