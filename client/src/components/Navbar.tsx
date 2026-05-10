import { Link, useLocation } from 'react-router-dom';
import { Database, PlusCircle, Github } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg text-gray-900 hover:text-black">
            <div className="w-8 h-8 bg-black text-white rounded flex items-center justify-center">
              <Database size={16} />
            </div>
            <span className="hidden sm:block">Data Nutrition Label</span>
            <span className="sm:hidden">DNL</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className={`text-sm font-medium px-3 py-1.5 rounded transition-colors ${
                location.pathname === '/'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Browse
            </Link>
            <Link
              to="/labels/new"
              className="flex items-center gap-1.5 bg-black text-white text-sm font-medium px-3 py-1.5 rounded hover:bg-gray-800 transition-colors"
            >
              <PlusCircle size={15} />
              New Label
            </Link>
            <a
              href="https://github.com/jhk2641/data-nutrition-label"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-900 transition-colors"
              aria-label="GitHub repository"
            >
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
