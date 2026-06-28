import { motion, AnimatePresence } from 'framer-motion';
import { X, Wand2, Loader2 } from 'lucide-react';
import { useForm, useFieldArray } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useEffect, useState } from 'react';

const API_URL = '/api/tasks';
const AI_URL = '/api/ai';

const TaskModal = ({ isOpen, onClose, task, refreshTasks }) => {
  const { register, control, handleSubmit, reset, getValues, formState: { errors, isSubmitting } } = useForm();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'subtasks'
  });
  const [isGeneratingSubtasks, setIsGeneratingSubtasks] = useState(false);

  useEffect(() => {
    if (task) {
      reset({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        category: task.category,
        status: task.status,
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
        estimatedTime: task.estimatedTime || '',
        tagsInput: (task.tags || []).join(', '),
        subtasks: task.subtasks || [],
      });
    } else {
      reset({
        title: '',
        description: '',
        priority: 'Medium',
        category: 'Work',
        status: 'Pending',
        dueDate: '',
        estimatedTime: '',
        tagsInput: '',
        subtasks: [],
      });
    }
  }, [task, reset, isOpen]);

  const handleAIBreakdown = async () => {
    const title = getValues('title');
    const description = getValues('description');

    if (!title || title.length < 3) {
      toast.warning('Please enter a title first to generate subtasks.');
      return;
    }

    try {
      setIsGeneratingSubtasks(true);
      const response = await axios.post(`${AI_URL}/breakdown`, { title, description });
      const newSubtasks = response.data.subtasks || [];
      
      if (newSubtasks.length === 0) {
        toast.info('AI could not generate subtasks for this.');
        return;
      }

      newSubtasks.forEach(subtaskTitle => {
        append({ title: subtaskTitle, isCompleted: false });
      });
      toast.success('AI generated subtasks!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to generate subtasks');
    } finally {
      setIsGeneratingSubtasks(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      // Parse comma-separated tags into an array
      const payload = { ...data };
      if (payload.tagsInput) {
        payload.tags = payload.tagsInput.split(',').map(t => t.trim()).filter(Boolean);
      } else {
        payload.tags = [];
      }
      delete payload.tagsInput;

      if (task) {
        await axios.put(`${API_URL}/${task._id}`, payload);
        toast.success('Task updated successfully');
      } else {
        await axios.post(API_URL, payload);
        toast.success('Task created successfully');
      }
      refreshTasks();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="glass-panel w-full max-w-2xl relative z-10 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center p-6 border-b border-slate-700/50 sticky top-0 bg-slate-900/80 backdrop-blur-md z-20">
              <h2 className="text-xl font-semibold">
                {task ? 'Edit Task' : 'Create New Task'}
              </h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Title *</label>
                <input 
                  {...register('title', { 
                    required: 'Title is required',
                    minLength: { value: 3, message: 'Minimum 3 characters' },
                    maxLength: { value: 100, message: 'Maximum 100 characters' }
                  })}
                  className="glass-input"
                  placeholder="Task title"
                />
                {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
                <textarea 
                  {...register('description', {
                    maxLength: { value: 1000, message: 'Maximum 1000 characters' }
                  })}
                  className="glass-input min-h-[100px] resize-y"
                  placeholder="Task description..."
                />
                {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Priority</label>
                  <select {...register('priority')} className="glass-input">
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Category</label>
                  <select {...register('category')} className="glass-input">
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Study">Study</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Health">Health</option>
                    <option value="Finance">Finance</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
                
                {task && (
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Status</label>
                    <select {...register('status')} className="glass-input">
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Due Date</label>
                  <input 
                    type="date"
                    {...register('dueDate')}
                    className="glass-input"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Estimated Time (minutes)</label>
                  <input 
                    type="number"
                    {...register('estimatedTime', { min: { value: 0, message: 'Must be positive' } })}
                    className="glass-input"
                    placeholder="e.g. 30"
                    min="0"
                  />
                  {errors.estimatedTime && <p className="text-red-400 text-sm mt-1">{errors.estimatedTime.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Tags (comma separated)</label>
                <input 
                  {...register('tagsInput')}
                  className="glass-input"
                  placeholder="e.g. urgent, frontend, bug"
                />
                <p className="text-xs text-slate-500 mt-1">Separate tags with commas</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-slate-300">Subtasks</label>
                  <button
                    type="button"
                    onClick={handleAIBreakdown}
                    disabled={isGeneratingSubtasks}
                    className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 hover:text-white border border-emerald-500/30 transition-all hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] disabled:opacity-50"
                  >
                    {isGeneratingSubtasks ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5" />}
                    {isGeneratingSubtasks ? 'Generating...' : 'AI Breakdown'}
                  </button>
                </div>
                <div className="space-y-2 mb-3">
                  {fields.map((item, index) => (
                    <div key={item.id} className="flex gap-2 items-center">
                      <input
                        type="checkbox"
                        {...register(`subtasks.${index}.isCompleted`)}
                        className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-indigo-500 focus:ring-indigo-500/20"
                      />
                      <input
                        {...register(`subtasks.${index}.title`, { required: true })}
                        className="glass-input flex-1 py-1 px-3 text-sm"
                        placeholder="Subtask title"
                      />
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="text-red-400 hover:text-red-300 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => append({ title: '', isCompleted: false })}
                  className="text-sm text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
                >
                  + Add Subtask
                </button>
              </div>

              <div className="flex justify-end gap-3 pt-6 border-t border-slate-700/50">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="glass-button-secondary"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="glass-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TaskModal;
