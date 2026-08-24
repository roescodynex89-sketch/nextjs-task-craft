'use client';

import { useForm } from 'react-hook-form';
import { FiPlusSquare, FiAlertCircle } from 'react-icons/fi';

type TaskFormData = {
  title: string;
  description?: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
};

export default function AddTaskPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    defaultValues: {
      priority: 'MEDIUM',
      status: 'PENDING',
    },
  });

 const onSubmit = async (data: TaskFormData) => {
  try {
    const res = await fetch('http://localhost:5000/api/v1/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (result.success) {
      alert('Task added to database!');
    } else {
      alert(result.message);
    }
  } catch (error) {
    console.error('Error creating task:', error);
  }
};

  return (

    
    <div className="max-w-full mx-auto space-y-6">
      {/* Header */}
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-4xl font-bold text-indigo-700">Create New Task</h1>
        

      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-xl space-y-6">
        
        {/* Title */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">
            Task Title <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Implement Express Error Middleware"
            {...register('title', {
              required: 'Task title is required',
              minLength: { value: 3, message: 'Title must be at least 3 characters' },
            })}
            className={`w-full px-4 py-2.5 bg-slate-950 border rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-colors ${
              errors.title ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
            }`}
          />
          {errors.title && (
            <p className="text-xs text-rose-400 flex items-center gap-1 mt-1">
              <FiAlertCircle className="w-3.5 h-3.5" />
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Description</label>
          <textarea
            rows={4}
            placeholder="Write brief task details or instructions..."
            {...register('description')}
            className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
          />
        </div>

        {/* Priority & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Priority */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200">Priority Level</label>
            <select
              {...register('priority')}
              className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            >
              <option value="LOW">Low Priority</option>
              <option value="MEDIUM">Medium Priority</option>
              <option value="HIGH">High Priority</option>
            </select>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200">Initial Status</label>
            <select
              {...register('status')}
              className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            >
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

        </div>

        {/* Submit Button add */}
        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-6 py-2.5 rounded-lg shadow-sm transition-all"
          >
            <FiPlusSquare className="w-4 h-4" />
            <span>Create Task</span>
          </button>
        </div>

      </form>
    </div>

  );
}