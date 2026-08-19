import Link from 'next/link';
import { FiCheckSquare, FiGithub, FiTwitter } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Branding & Copyright */}
        <div className="flex items-center gap-2 text-slate-300">
          <FiCheckSquare className="w-5 h-5 text-indigo-500" />
          <span className="font-semibold text-white">TaskCraft</span>
          <span className="text-sm text-slate-500">
            © {new Date().getFullYear()} TaskCraft Inc. All rights reserved.
          </span>
        </div>

        {/* Right: Quick Links / Socials */}
        <div className="flex items-center gap-6 text-sm">
          <Link href="/privacy" className="hover:text-slate-200 transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-slate-200 transition-colors">
            Terms
          </Link>
          <div className="flex items-center gap-3 border-l border-slate-800 pl-6 text-slate-400">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              <FiTwitter className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}