import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon, subtitle, trend }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="glass-panel p-6 relative overflow-hidden group"
    >
      <div className="absolute -top-4 -right-4 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-300 scale-[2]">
        {icon}
      </div>
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-slate-400 font-medium">{title}</h3>
        <div className="p-2 bg-slate-800/80 rounded-lg border border-slate-700/50">
          {icon}
        </div>
      </div>
      <div className="flex items-baseline gap-2 relative z-10">
        <motion.span 
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          className="text-4xl font-bold text-white"
        >
          {value}
        </motion.span>
        {trend && <span className="text-sm text-green-400 font-medium">{trend}</span>}
      </div>
      {subtitle && <p className="text-sm text-slate-400 mt-2 relative z-10">{subtitle}</p>}
    </motion.div>
  );
};

export default StatCard;
