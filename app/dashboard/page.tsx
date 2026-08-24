'use client';

import { useState, useEffect } from 'react';
import { 
  FiSearch, 
  FiList, 
  FiClock, 
  FiCheckCircle, 
  FiEdit, 
  FiTrash2, 
  FiCheck, 
} from 'react-icons/fi';

type Task = {
  id: string;
  title: string;
  description?: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  createdAt: string;
};

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'ALL' | 'PENDING' | 'COMPLETED'>('ALL');

  // Backend API থেকে ডাটা ফেচ করা
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/v1/tasks');
      const result = await res.json();

      if (result.success) {
        setTasks(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Client-side Search & Tab Filter
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesTab = 
      activeTab === 'ALL' 
        ? true 
        : activeTab === 'COMPLETED' 
        ? task.status === 'COMPLETED' 
        : task.status !== 'COMPLETED';

    return matchesSearch && matchesTab;
  });

  // Stats Calculation
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((t) => t.status !== 'COMPLETED').length;
  const completedTasks = tasks.filter((t) => t.status === 'COMPLETED').length;

  return (
    <div className="space-y-6 sm:space-y-8 bg-slate-900 p-3 sm:p-6 rounded-xl">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-slate-950 border border-slate-800 p-4 sm:p-5 rounded-xl flex items-center gap-3 sm:gap-4">
          <div className="p-2.5 sm:p-3 bg-indigo-500/10 text-indigo-400 rounded-lg shrink-0">
            <FiList className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider truncate">Total Tasks</p>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">{totalTasks}</h3>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-4 sm:p-5 rounded-xl flex items-center gap-3 sm:gap-4">
          <div className="p-2.5 sm:p-3 bg-amber-500/10 text-amber-400 rounded-lg shrink-0">
            <FiClock className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider truncate">Pending</p>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">{pendingTasks}</h3>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-4 sm:p-5 rounded-xl flex items-center gap-3 sm:gap-4 xs:col-span-2 sm:col-span-1">
          <div className="p-2.5 sm:p-3 bg-emerald-500/10 text-emerald-400 rounded-lg shrink-0">
            <FiCheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider truncate">Completed</p>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">{completedTasks}</h3>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 bg-slate-950 p-3 sm:p-4 rounded-xl border border-slate-800">
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 overflow-x-auto">
          {(['ALL', 'PENDING', 'COMPLETED'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 sm:px-4 py-2 text-xs font-semibold rounded-md transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:flex-1 sm:max-w-md">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {loading ? (
          <div className="text-center py-10 text-slate-400 text-sm">Loading tasks from database...</div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-10 text-slate-500 text-sm">No tasks found.</div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className="bg-slate-950 border border-slate-800 hover:border-slate-700 p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 transition-all"
            >
              <div className="space-y-2 min-w-0 sm:max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <h4 className={`font-semibold text-sm sm:text-base break-words ${task.status === 'COMPLETED' ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                    {task.title}
                  </h4>

                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 ${
                      task.priority === 'HIGH'
                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        : task.priority === 'MEDIUM'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 line-clamp-2 break-words">{task.description || 'No description provided.'}</p>
                <p className="text-[11px] sm:text-xs text-slate-500">Created on {new Date(task.createdAt).toLocaleDateString()}</p>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  title="Mark Complete"
                  className={`p-2 rounded-lg border transition-colors ${
                    task.status === 'COMPLETED'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-emerald-400'
                  }`}
                >
                  <FiCheck className="w-4 h-4" />
                </button>

                <button
                  title="Edit Task"
                  className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-indigo-400 transition-colors"
                >
                  <FiEdit className="w-4 h-4" />
                </button>

                <button
                  title="Delete Task"
                  className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-rose-400 transition-colors"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}



