
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';


interface HeaderProps {
  isLoggedIn: boolean;
  onLogout: () => void;
  user?: {
    name?: string;
    firstName?: string;
    lastName?: string;
  } | null;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLogout, user }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // Node.contains() checks if the clicked element is a descendant of the node
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    // This is a cleanup function to remove the event listener when the component unmounts or menuOpen changes
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [menuOpen]);

  return (
    <header className="bg-white dark:bg-slate-800 shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 2a6 6 0 00-6 6c0 1.887.832 3.565 2.146 4.685A5.526 5.526 0 004.5 18h11a5.526 5.526 0 00-1.646-5.315A5.986 5.986 0 0016 8a6 6 0 00-6-6zm-3.5 9.5a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm7 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" />
            </svg>
            <h1 className="ml-3 text-2xl font-bold text-slate-800 dark:text-white">Gemini Recipe Parser</h1>
          </div>
          {isLoggedIn && user ? (
            <div className="relative" ref={menuRef}>
              <button
                className="flex items-center space-x-2 px-4 py-2 rounded-md font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors duration-200 cursor-pointer"
                onClick={() => setMenuOpen((open) => !open)}
                aria-haspopup="true"
                aria-expanded={menuOpen}
              >
                
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md shadow-lg z-50">
                  <span>{user.name?.trim()}</span>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout();
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className={`px-4 py-2 rounded-md font-semibold text-white transition-colors duration-200 bg-green-500 hover:bg-green-600 cursor-pointer`}
            >
              Log In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
