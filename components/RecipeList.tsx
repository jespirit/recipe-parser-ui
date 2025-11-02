
import React from 'react';
import type { Recipe } from '../types';
import RecipeCard from './RecipeCard';

interface RecipeListProps {
  recipes: Recipe[];
  searchQuery: string;
  onSelectRecipe: (recipe: Recipe) => void;
  onDeleteRecipe: (recipeId: string) => void;
}

const RecipeList: React.FC<RecipeListProps> = ({ recipes, searchQuery, onSelectRecipe, onDeleteRecipe }) => {
  if (searchQuery.trim() !== '' && recipes.length === 0) {
    return (
      <div className="text-center py-12 px-6 bg-slate-100 dark:bg-slate-800 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="mt-2 text-xl font-medium text-slate-800 dark:text-white">No recipes found</h3>
        <p className="mt-1 text-slate-500 dark:text-slate-400">Please refine your search.</p>
      </div>
    );
  }
  if (recipes.length === 0) {
    return (
      <div className="text-center py-12 px-6 bg-slate-100 dark:bg-slate-800 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="mt-2 text-xl font-medium text-slate-800 dark:text-white">No Saved Recipes</h3>
        <p className="mt-1 text-slate-500 dark:text-slate-400">Parse a new recipe to add it to your collection.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard 
            key={recipe.id} 
            recipe={recipe} 
            onSelect={() => onSelectRecipe(recipe)}
            onDelete={() => onDeleteRecipe(recipe.id)}
        />
      ))}
    </div>
  );
};

export default RecipeList;
