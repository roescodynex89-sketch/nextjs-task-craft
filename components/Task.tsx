'use client';

import { useState } from 'react';
import { 
  FiCheck, 
  FiTrash2, 
  FiEdit, 
  FiClock, 
  FiCheckCircle, 
  FiList, 
  FiSearch,
  FiPlus
} from 'react-icons/fi';
import Link from 'next/link';

// Dummy Data (Phase 1 & 2 Backend connect করার পর API থেকে ডাটা আসবে)
const INITIAL_TASKS = [
  {
    id: '1',
    title: 'Setup Express MVC & Core Architecture',
    description: 'Structure routes, controllers, services, and repositories cleanly.',
    status: 'COMPLETED',
    priority: 'HIGH',
    dueDate: '2026-08-20',
  },
  {
    id: '2',
    title: 'Configure PostgreSQL with Prisma ORM',
    description: 'Write schema.prisma with 1:N relations, indices, and enum types.',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    dueDate: '2026-08-21',
  },
  {
    id: '3',
    title: 'Implement Advanced Filtering & Search',
    description: 'Add pagination, sorting, and case-insensitive search in task repository.',
    status: 'PENDING',
    priority: 'MEDIUM',
    dueDate: '2026-08-22',
  },
];

export default function Task() {
  const [tasks] = useState(INITIAL_TASKS);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'COMPLETED'>('ALL');

  // Stats
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status !== 'COMPLETED').length;
  const completed = tasks.filter((t) => t.status === 'COMPLETED').length;

  return (
    <div className="space-y-12 bg-slate-900">
      
     

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4
      ">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-lg">
            <FiList className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Tasks</p>
            <h3 className="text-2xl font-bold text-white mt-1">{total}</h3>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
            <FiClock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pending</p>
            <h3 className="text-2xl font-bold text-white mt-1">{pending}</h3>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <FiCheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Completed</p>
            <h3 className="text-2xl font-bold text-white mt-1">{completed}</h3>
          </div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-900 p-4 rounded-xl border border-slate-800">
        
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          {(['ALL', 'PENDING', 'COMPLETED'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
                filter === tab
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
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
            placeholder="Search by title..."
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
            {/* Task Info */}
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-3">
                <h4
                  className={`font-semibold text-base ${
                    task.status === 'COMPLETED' ? 'line-through text-slate-500' : 'text-slate-100'
                  }`}
                >
                  {task.title}
                </h4>

                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    task.priority === 'HIGH'
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}
                >
                  {task.priority}
                </span>
              </div>

              <p className="text-sm text-slate-400 line-clamp-2">{task.description}</p>
              <p className="text-xs text-slate-500">Due: {task.dueDate}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                title="Mark Complete"
                className={`p-2 rounded-lg border transition-colors ${
                  task.status === 'COMPLETED'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-emerald-400'
                }`}
              >
                <FiCheck className="w-4 h-4" />
              </button>

              <button
                title="Edit Task"
                className="p-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 hover:text-indigo-400 transition-colors"
              >
                <FiEdit className="w-4 h-4" />
              </button>

              <button
                title="Delete Task"
                className="p-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 hover:text-rose-400 transition-colors"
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