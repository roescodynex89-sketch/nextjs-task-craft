import Link from 'next/link';
import { FiCheckSquare, FiPlusSquare, FiLayout, FiLogIn, FiUserPlus } from 'react-icons/fi';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 text-slate-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-indigo-600 rounded-lg group-hover:bg-indigo-500 transition-colors">
            <FiCheckSquare className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
            TaskCraft
          </span>
        </Link>

        {/* Middle: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 px-3 py-2 rounded-md transition-colors"
          >
            <FiLayout className="w-4 h-4 text-indigo-400" />
            Dashboard
          </Link>
          <Link
            href="/add-task"
            className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 px-3 py-2 rounded-md transition-colors"
          >
            <FiPlusSquare className="w-4 h-4 text-indigo-400" />
            Add Task
          </Link>
        </nav>

        {/* Right: Auth Action Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white px-3 py-2 rounded-md border border-slate-700 hover:border-slate-600 transition-all"
          >
            <FiLogIn className="w-4 h-4 text-slate-400" />
            <span>Login</span>
          </Link>
          <Link
            href="/register"
            className="flex items-center gap-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-md shadow-sm transition-all"
          >
            <FiUserPlus className="w-4 h-4" />
            <span>Register</span>
          </Link>
        </div>

      </div>
    </header>
  );
}