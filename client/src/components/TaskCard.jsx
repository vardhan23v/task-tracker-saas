import { motion } from 'framer-motion';
import { Calendar, MoreVertical, Edit2, Trash2, CheckCircle, Archive, Copy, Clock, Tag } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const API_URL = '/api/tasks';

const TaskCard = ({ task, onEdit, refreshTasks }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const priorityConfig = {
    Low: { bg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25', dot: 'bg-emerald-400' },
    Medium: { bg: 'bg-blue-500/15 text-blue-400 border-blue-500/25', dot: 'bg-blue-400' },
    High: { bg: 'bg-orange-500/15 text-orange-400 border-orange-500/25', dot: 'bg-orange-400' },
    Urgent: { bg: 'bg-red-500/15 text-red-400 border-red-500/25', dot: 'bg-red-400' },
  };

  const statusConfig = {
    'Pending': { text: 'text-yellow-400', bg: 'bg-yellow-900/30', dot: 'bg-yellow-400' },
    'In Progress': { text: 'text-blue-400', bg: 'bg-blue-900/30', dot: 'bg-blue-400' },
    'Completed': { text: 'text-green-400', bg: 'bg-green-900/30', dot: 'bg-green-400' },
    'Archived': { text: 'text-purple-400', bg: 'bg-purple-900/30', dot: 'bg-purple-400' },
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await axios.patch(`${API_URL}/${task._id}/status`, { status: newStatus });
      toast.success(`Task marked as ${newStatus}`);
      refreshTasks();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`${API_URL}/${task._id}`);
        toast.success('Task deleted');
        refreshTasks();
      } catch (error) {
        toast.error('Failed to delete task');
      }
    }
  };

  const handleDuplicate = async () => {
    try {
      await axios.patch(`${API_URL}/${task._id}/duplicate`);
      toast.success('Task duplicated');
      refreshTasks();
    } catch (error) {
      toast.error('Failed to duplicate task');
    }
  };

  const handleArchive = async () => {
    try {
      await axios.patch(`${API_URL}/${task._id}/archive`);
      toast.success('Task archived');
      refreshTasks();
    } catch (error) {
      toast.error('Failed to archive task');
    }
  };

  const pConfig = priorityConfig[task.priority] || priorityConfig.Medium;
  const sConfig = statusConfig[task.status] || statusConfig.Pending;

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Completed' && task.status !== 'Archived';

  const subtasksTotal = task.subtasks?.length || 0;
  const subtasksCompleted = task.subtasks?.filter(st => st.isCompleted).length || 0;
  const subtasksPercentage = subtasksTotal === 0 ? 0 : Math.round((subtasksCompleted / subtasksTotal) * 100);

  const formatTime = (mins) => {
    if (!mins) return null;
    if (mins < 60) return `${mins}m`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={item}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={clsx(
        "glass-panel p-5 flex flex-col relative group",
        task.status === 'Completed' && "opacity-60",
        isOverdue && "!border-red-500/30"
      )}
    >
      {/* Top row: Priority, Category, Menu */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex gap-2 flex-wrap items-center">
          <span className={twMerge("text-xs px-2.5 py-1 rounded-full border font-medium flex items-center gap-1.5", pConfig.bg)}>
            <span className={`w-1.5 h-1.5 rounded-full ${pConfig.dot}`} />
            {task.priority}
          </span>
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/50">
            {task.category}
          </span>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-slate-700/50 transition-all opacity-0 group-hover:opacity-100"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {showMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="absolute right-0 top-8 w-44 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl z-20 overflow-hidden py-1"
            >
              <button onClick={() => { setShowMenu(false); onEdit(); }} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700/60 flex items-center gap-2.5 transition-colors">
                <Edit2 className="w-4 h-4 text-slate-400" /> Edit
              </button>
              {task.status !== 'Completed' && (
                <button onClick={() => { setShowMenu(false); handleStatusChange('Completed'); }} className="w-full text-left px-4 py-2.5 text-sm text-green-400 hover:bg-slate-700/60 flex items-center gap-2.5 transition-colors">
                  <CheckCircle className="w-4 h-4" /> Complete
                </button>
              )}
              {task.status === 'Completed' && (
                <button onClick={() => { setShowMenu(false); handleStatusChange('Pending'); }} className="w-full text-left px-4 py-2.5 text-sm text-yellow-400 hover:bg-slate-700/60 flex items-center gap-2.5 transition-colors">
                  <Clock className="w-4 h-4" /> Restore
                </button>
              )}
              <button onClick={() => { setShowMenu(false); handleDuplicate(); }} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700/60 flex items-center gap-2.5 transition-colors">
                <Copy className="w-4 h-4 text-slate-400" /> Duplicate
              </button>
              <button onClick={() => { setShowMenu(false); handleArchive(); }} className="w-full text-left px-4 py-2.5 text-sm text-purple-400 hover:bg-slate-700/60 flex items-center gap-2.5 transition-colors">
                <Archive className="w-4 h-4" /> Archive
              </button>
              <div className="border-t border-slate-700 my-1" />
              <button onClick={() => { setShowMenu(false); handleDelete(); }} className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2.5 transition-colors">
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Title with Quick Complete Checkbox */}
      <div className="flex items-start gap-3 mb-1.5">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleStatusChange(task.status === 'Completed' ? 'Pending' : 'Completed');
          }}
          className={clsx(
            "mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
            task.status === 'Completed' 
              ? "bg-emerald-500 border-emerald-500 text-slate-900" 
              : "border-slate-500 hover:border-emerald-500 text-transparent hover:text-emerald-500/50"
          )}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </button>
        <h4 className={clsx("font-semibold text-lg line-clamp-1 transition-colors", task.status === 'Completed' ? "line-through text-slate-500" : "text-white")}>
          {task.title}
        </h4>
      </div>

      {/* Description */}
      <p className="text-sm text-slate-400 mb-3 line-clamp-2 flex-grow leading-relaxed">
        {task.description || "No description provided."}
      </p>

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex gap-1.5 flex-wrap mb-3">
          {task.tags.slice(0, 3).map((tag, i) => (
            <span key={i} className="text-xs px-2 py-0.5 rounded-md bg-slate-800/60 text-slate-400 border border-slate-700/40 flex items-center gap-1">
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
          {task.tags.length > 3 && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-slate-800/60 text-slate-500">
              +{task.tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Subtasks Progress */}
      {subtasksTotal > 0 && (
        <div className="mb-3">
          <div className="flex justify-between text-xs text-slate-400 mb-1 font-medium">
            <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Subtasks</span>
            <span>{subtasksCompleted}/{subtasksTotal}</span>
          </div>
          <div className="w-full bg-slate-800/80 rounded-full h-1.5 border border-slate-700/50 overflow-hidden">
            <div 
              className={clsx(
                "h-1.5 rounded-full transition-all duration-500",
                subtasksCompleted === subtasksTotal ? "bg-green-500" : "bg-indigo-500"
              )}
              style={{ width: `${subtasksPercentage}%` }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-700/30">
        <div className="flex items-center gap-3">
          {/* Due Date */}
          <div className={clsx("flex items-center gap-1 text-xs", isOverdue ? "text-red-400" : "text-slate-500")}>
            <Calendar className="w-3.5 h-3.5" />
            <span>
              {task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'No date'}
            </span>
          </div>
          
          {/* Estimated Time */}
          {task.estimatedTime && (
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTime(task.estimatedTime)}</span>
            </div>
          )}
        </div>

        {/* Status Badge */}
        <span className={twMerge("text-xs px-2 py-0.5 rounded-full flex items-center gap-1.5 font-medium", sConfig.bg, sConfig.text)}>
          <span className={`w-1.5 h-1.5 rounded-full ${sConfig.dot} ${task.status === 'In Progress' ? 'animate-pulse' : ''}`} />
          {task.status}
        </span>
      </div>
    </motion.div>
  );
};

export default TaskCard;
