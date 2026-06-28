import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, ListTodo, AlertCircle, Plus } from 'lucide-react';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';
import Sidebar from '../components/Sidebar';
import FilterBar from '../components/FilterBar';
import ProgressBar from '../components/ProgressBar';
import QuickAdd from '../components/QuickAdd';
import KanbanBoard from '../components/KanbanBoard';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = '/api/tasks';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'kanban'

  // Sidebar
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeStatus, setActiveStatus] = useState('');
  const [activeCategory, setActiveCategory] = useState('');

  // Filter Bar
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('');
  const [sort, setSort] = useState('newest');

  const searchRef = useRef(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    
    // If dropped outside a droppable area, or dropped in the same place
    if (!destination || (destination.droppableId === source.droppableId && destination.index === source.index)) {
      return;
    }

    const newStatus = destination.droppableId;
    
    // Optimistic UI update
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task._id === draggableId ? { ...task, status: newStatus } : task
      )
    );

    try {
      await axios.patch(`${API_URL}/${draggableId}/status`, { status: newStatus });
      toast.success(`Task moved to ${newStatus}`);
    } catch (error) {
      toast.error('Failed to update task status');
      fetchTasks(); // Revert on failure
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl/Cmd + N = New Task
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        setSelectedTask(null);
        setIsModalOpen(true);
      }
      // Ctrl/Cmd + K = Focus Search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      // Escape = Close modal
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  // Client-side filtering & sorting
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Status filter (sidebar)
    if (activeStatus) {
      result = result.filter(t => t.status === activeStatus);
    }

    // Category filter (sidebar)
    if (activeCategory) {
      result = result.filter(t => t.category === activeCategory);
    }

    // Priority filter (filter bar)
    if (priority) {
      result = result.filter(t => t.priority === priority);
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q)) ||
        (t.tags && t.tags.some(tag => tag.toLowerCase().includes(q)))
      );
    }

    // Sort
    result.sort((a, b) => {
      if (sort === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sort === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      if (sort === 'alphabetical') return a.title.localeCompare(b.title);
      if (sort === 'recently_updated') return new Date(b.updatedAt) - new Date(a.updatedAt);
      return 0;
    });

    return result;
  }, [tasks, activeStatus, activeCategory, priority, search, sort]);

  // Stats (from ALL tasks, not filtered)
  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    pending: tasks.filter(t => t.status === 'Pending' || t.status === 'In Progress').length,
    highPriority: tasks.filter(t => t.priority === 'High' || t.priority === 'Urgent').length,
  }), [tasks]);

  // Task counts by status (for sidebar badges)
  const taskCounts = useMemo(() => ({
    total: tasks.length,
    'Pending': tasks.filter(t => t.status === 'Pending').length,
    'In Progress': tasks.filter(t => t.status === 'In Progress').length,
    'Completed': tasks.filter(t => t.status === 'Completed').length,
    'Archived': tasks.filter(t => t.status === 'Archived').length,
  }), [tasks]);

  const percentage = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  // Export CSV
  const handleExportCSV = useCallback(() => {
    if (tasks.length === 0) {
      toast.warning('No tasks to export');
      return;
    }
    const headers = ['Title', 'Description', 'Priority', 'Status', 'Category', 'Due Date', 'Created At'];
    const rows = tasks.map(t => [
      `"${(t.title || '').replace(/"/g, '""')}"`,
      `"${(t.description || '').replace(/"/g, '""')}"`,
      t.priority,
      t.status,
      t.category,
      t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '',
      new Date(t.createdAt).toLocaleDateString(),
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tasks_export_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Tasks exported successfully!');
  }, [tasks]);

  return (
    <div className="flex gap-6">
      {/* Sidebar */}
      <Sidebar
        activeStatus={activeStatus}
        setActiveStatus={setActiveStatus}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        taskCounts={taskCounts}
        onExportCSV={handleExportCSV}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* Main Content */}
      <div className="flex-1 min-w-0 space-y-6">
        {/* Header & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
        >
          <div>
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Welcome back!
            </h2>
            <p className="text-slate-400 mt-1">Here's what's happening with your tasks today.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="glass-panel flex p-1 rounded-xl">
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors flex items-center justify-center ${viewMode === 'list' ? 'bg-primary/20 text-primary' : 'text-slate-400 hover:text-white'}`}
                title="List View"
              >
                <ListTodo className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode('kanban')}
                className={`p-2 rounded-lg transition-colors flex items-center justify-center ${viewMode === 'kanban' ? 'bg-primary/20 text-primary' : 'text-slate-400 hover:text-white'}`}
                title="Kanban Board"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>
              </button>
            </div>
            <button
              onClick={() => { setSelectedTask(null); setIsModalOpen(true); }}
              className="glass-button"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">New Task</span>
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            title="Total Tasks"
            value={stats.total}
            icon={<ListTodo className="w-6 h-6 text-blue-400" />}
            trend={`+${tasks.filter(t => {
              const created = new Date(t.createdAt);
              const now = new Date();
              return created.toDateString() === now.toDateString();
            }).length} today`}
          />
          <StatCard
            title="Completed"
            value={stats.completed}
            icon={<CheckCircle2 className="w-6 h-6 text-green-400" />}
            subtitle={`${percentage}% completion rate`}
          />
          <StatCard
            title="Pending"
            value={stats.pending}
            icon={<Clock className="w-6 h-6 text-orange-400" />}
          />
          <StatCard
            title="High Priority"
            value={stats.highPriority}
            icon={<AlertCircle className="w-6 h-6 text-red-400" />}
          />
        </div>

        {/* Progress Bar */}
        <ProgressBar completed={stats.completed} total={stats.total} />

        {/* Filter Bar */}
        <FilterBar
          search={search}
          setSearch={setSearch}
          priority={priority}
          setPriority={setPriority}
          sort={sort}
          setSort={setSort}
          searchRef={searchRef}
        />

        {/* Quick Add */}
        <QuickAdd refreshTasks={fetchTasks} />

        {/* Task List Section / Kanban Section */}
        {viewMode === 'kanban' ? (
          <div className="mt-8">
            <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <h3 className="text-xl font-semibold">
                Kanban Board
                <span className="text-sm font-normal text-slate-500 ml-2">({filteredTasks.length} tasks)</span>
              </h3>
            </div>
            <KanbanBoard 
              tasks={filteredTasks} 
              onEdit={(task) => { setSelectedTask(task); setIsModalOpen(true); }}
              refreshTasks={fetchTasks}
              onDragEnd={handleDragEnd}
            />
          </div>
        ) : (
          <div className="glass-panel p-6">
            <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <h3 className="text-xl font-semibold">
                {activeStatus || 'All'} Tasks
                <span className="text-sm font-normal text-slate-500 ml-2">({filteredTasks.length})</span>
              </h3>
              {/* Mobile filter summary */}
              <div className="flex gap-2 flex-wrap lg:hidden">
                {activeCategory && (
                  <span className="text-xs px-2 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {activeCategory}
                    <button onClick={() => setActiveCategory('')} className="ml-1 text-slate-500 hover:text-white">×</button>
                  </span>
                )}
                {priority && (
                  <span className="text-xs px-2 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {priority}
                    <button onClick={() => setPriority('')} className="ml-1 text-slate-500 hover:text-white">×</button>
                  </span>
                )}
              </div>
            </div>

            <TaskList
              tasks={filteredTasks}
              loading={loading}
              onEdit={(task) => { setSelectedTask(task); setIsModalOpen(true); }}
              refreshTasks={fetchTasks}
            />
          </div>
        )}
      </div>

      {isModalOpen && (
        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          task={selectedTask}
          refreshTasks={fetchTasks}
        />
      )}
    </div>
  );
};

export default Dashboard;
