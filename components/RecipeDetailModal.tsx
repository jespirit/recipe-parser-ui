
import React from 'react';
import type { Recipe } from '../types';

interface RecipeDetailModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({ recipe, onClose }) => {
  if (!recipe) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{recipe.name}</h2>
                    <p className="text-md text-slate-500 dark:text-slate-400 mt-1">By: {recipe.author}</p>
                </div>
                <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="mt-6 space-y-6">
                <div>
                    <h3 className="font-semibold text-xl text-slate-700 dark:text-slate-200 mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">Ingredients</h3>
                    <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300">
                        {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                    </ul>
                </div>
                
                <div>
                    <h3 className="font-semibold text-xl text-slate-700 dark:text-slate-200 mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">Instructions</h3>
                    <ol className="list-decimal list-inside space-y-3 text-slate-600 dark:text-slate-300">
                        {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
                    </ol>
                </div>
                
                {recipe.nutrition && (
                    <div>
                        <h3 className="font-semibold text-xl text-slate-700 dark:text-slate-200 mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">Nutrition Facts</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                            <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-md">
                                <p className="font-bold text-indigo-600 dark:text-indigo-400">{recipe.nutrition.calories}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Calories</p>
                            </div>
                             <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-md">
                                <p className="font-bold text-indigo-600 dark:text-indigo-400">{recipe.nutrition.protein}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Protein</p>
                            </div>
                             <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-md">
                                <p className="font-bold text-indigo-600 dark:text-indigo-400">{recipe.nutrition.carbs}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Carbs</p>
                            </div>
                             <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-md">
                                <p className="font-bold text-indigo-600 dark:text-indigo-400">{recipe.nutrition.fat}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Fat</p>
                            </div>
                        </div>
                    </div>
                )}

                {recipe.notes && (
                    <div>
                        <h3 className="font-semibold text-xl text-slate-700 dark:text-slate-200 mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">Notes</h3>
                        <p className="text-slate-600 dark:text-slate-300 italic bg-slate-100 dark:bg-slate-700 p-4 rounded-md">{recipe.notes}</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailModal;
