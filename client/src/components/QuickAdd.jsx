import { Plus, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = '/api/tasks';
const AI_URL = '/api/ai';

const QuickAdd = ({ refreshTasks }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || title.trim().length < 3) {
      toast.warning('Title must be at least 3 characters');
      return;
    }

    try {
      setLoading(true);
      
      let category = 'Work';
      let priority = 'Medium';
      
      try {
        const aiResponse = await axios.post(`${AI_URL}/categorize`, { title: title.trim() });
        category = aiResponse.data.category || category;
        priority = aiResponse.data.priority || priority;
      } catch (err) {
        console.error('AI categorization failed, using defaults', err);
      }

      await axios.post(API_URL, { title: title.trim(), priority, category });
      toast.success(`Task added as ${priority} priority in ${category}`);
      setTitle('');
      setIsOpen(false);
      refreshTasks();
    } catch (error) {
      toast.error('Failed to add task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {!isOpen ? (
        <motion.button
          key="trigger"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(true)}
          className="w-full border-2 border-dashed border-slate-700 hover:border-primary/50 rounded-2xl p-4 flex items-center justify-center gap-2 text-slate-500 hover:text-primary transition-all duration-300 group"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          <span className="font-medium">Quick Add Task</span>
        </motion.button>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          onSubmit={handleSubmit}
          className="glass-panel p-4 flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
            <Plus className="w-4 h-4 text-white" />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="glass-input flex-1"
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setIsOpen(false);
                setTitle('');
              }
            }}
          />
          <button
            type="submit"
            disabled={loading}
            className="glass-button text-sm"
          >
            {loading ? 'Adding...' : 'Add'}
          </button>
          <button
            type="button"
            onClick={() => { setIsOpen(false); setTitle(''); }}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
};

export default QuickAdd;
