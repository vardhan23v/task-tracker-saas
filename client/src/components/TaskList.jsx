import { motion } from 'framer-motion';
import TaskCard from './TaskCard';

const TaskList = ({ tasks, loading, onEdit, refreshTasks }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="glass-panel p-6 h-48 animate-pulse bg-slate-800/50" />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-48 h-48 mb-6 opacity-80">
          <svg className="w-full h-full text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-slate-300">No tasks found</h3>
        <p className="text-slate-500 mt-2">Get started by creating a new task.</p>
      </div>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {tasks.map(task => (
        <TaskCard 
          key={task._id} 
          task={task} 
          onEdit={() => onEdit(task)} 
          refreshTasks={refreshTasks}
        />
      ))}
    </motion.div>
  );
};

export default TaskList;
