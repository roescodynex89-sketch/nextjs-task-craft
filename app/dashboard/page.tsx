'use client';

import { useState } from 'react';
import { 
  FiSearch, 
  FiList, 
  FiClock, 
  FiCheckCircle, 
  FiEdit, 
  FiTrash2, 
  FiCheck, 
  
} from 'react-icons/fi';

// Dummy Task Data (Backend Connect করার পর API থেকে আসবে)
const INITIAL_DUMMY_TASKS = [
  {
    id: '1',
    title: 'Setup Express MVC Architecture',
    description: 'Configure folder structure with routes, controllers, and services.',
    status: 'COMPLETED',
    priority: 'HIGH',
    createdAt: '2026-08-18',
  },
  {
    id: '2',
    title: 'Design Prisma Schema & Migration',
    description: 'Create PostgreSQL tables with relations and indices.',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    createdAt: '2026-08-19',
  },
  {
    id: '3',
    title: 'Integrate Zod Request Validation',
    description: 'Add validation middleware for create and update task routes.',
    status: 'PENDING',
    priority: 'MEDIUM',
    createdAt: '2026-08-19',
  },
];

export default function DashboardPage() {
  const [tasks] = useState(INITIAL_DUMMY_TASKS);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'ALL' | 'PENDING' | 'COMPLETED'>('ALL');

  // Stats Calculation
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((t) => t.status !== 'COMPLETED').length;
  const completedTasks = tasks.filter((t) => t.status === 'COMPLETED').length;

  return (
    <div className="space-y-8 bg-slate-900  ">
    

      {/* Stats Cards */}
      <div className=" grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-lg">
            <FiList className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Tasks</p>
            <h3 className="text-2xl font-bold text-white mt-1">{totalTasks}</h3>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
            <FiClock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Pending</p>
            <h3 className="text-2xl font-bold text-white mt-1">{pendingTasks}</h3>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <FiCheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Completed</p>
            <h3 className="text-2xl font-bold text-white mt-1">{completedTasks}</h3>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-900 p-4 rounded-xl border border-slate-800">
        
        {/* Status Filter Buttons */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          {(['ALL', 'PENDING', 'COMPLETED'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-slate-900 border border-slate-800 hover:border-slate-700 p-5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
          >
            {/* Left Content */}
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3">
                <h4 className={`font-semibold text-base ${task.status === 'COMPLETED' ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                  {task.title}
                </h4>

                {/* Priority Badge */}
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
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

              <p className="text-sm text-slate-400 line-clamp-2">{task.description}</p>
              <p className="text-xs text-slate-500">Created on {task.createdAt}</p>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                title="Mark Complete"
                className={`p-2 rounded-lg border transition-colors ${
                  task.status === 'COMPLETED'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-emerald-400 hover:border-emerald-500/30'
                }`}
              >
                <FiCheck className="w-4 h-4" />
              </button>

              <button
                title="Edit Task"
                className="p-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-colors"
              >
                <FiEdit className="w-4 h-4" />
              </button>

              <button
                title="Delete Task"
                className="p-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 hover:text-rose-400 hover:border-rose-500/30 transition-colors"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}