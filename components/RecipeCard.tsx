
import React from 'react';
import type { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: () => void;
  onDelete: (e: React.MouseEvent) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSelect, onDelete }) => {
  return (
    <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col group">
      <div onClick={onSelect} className="cursor-pointer flex-grow p-5">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400">{recipe.name}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">By: {recipe.author}</p>
        <p className="text-xs text-slate-400 mt-4">{recipe.ingredients.length} ingredients | {recipe.instructions.length} steps</p>
      </div>
      <button 
        onClick={onDelete}
        className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 hover:bg-red-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Delete recipe"
        title="Delete recipe"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default RecipeCard;
