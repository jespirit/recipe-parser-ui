
import React from 'react';

interface HeaderProps {
  isLoggedIn: boolean;
  onLoginToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLoginToggle }) => {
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
          <button
            onClick={onLoginToggle}
            className={`px-4 py-2 rounded-md font-semibold text-white transition-colors duration-200 ${
              isLoggedIn
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            {isLoggedIn ? 'Log Out' : 'Log In'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
