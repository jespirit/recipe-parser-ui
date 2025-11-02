import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder = 'Search recipes...' }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    console.log('handleSearch called with query:', searchQuery);
    e.preventDefault();
    onSearch(searchQuery.trim());
  };

  const handleClear = () => {
    setSearchQuery('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSearch} className="w-full">
      <div className="relative flex items-center">
        <div className="absolute left-3 text-slate-400">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-5 w-5" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
            />
          </svg>
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-20 py-3 rounded-lg border border-slate-300 dark:border-slate-600 
                     bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200
                     placeholder-slate-400 dark:placeholder-slate-500
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     transition-all"
        />
        <div className="absolute right-2 flex space-x-1">
          {searchQuery && (
            <button
              type="button"
              onClick={handleClear}
              className="px-3 py-1.5 text-sm text-slate-600 dark:text-slate-400 
                       hover:text-slate-800 dark:hover:text-slate-200
                       transition-colors"
            >
              Clear
            </button>
          )}
          <button
            type="submit"
            className="px-4 py-1.5 bg-indigo-600 text-white rounded-md
                     hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600
                     transition-colors font-medium text-sm"
          >
            Search
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;
