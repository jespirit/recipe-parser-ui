import React, { useState } from 'react';
import { scrapeRecipeFromUrl } from '../services/geminiService';
import type { Recipe } from '../types';
import { scrapeRecipe } from '@/services/recipeScraperService';

interface RecipeParserProps {
  onSaveRecipe: (recipe: Omit<Recipe, 'id'>) => void;
  isLoggedIn: boolean;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center space-x-2">
    <div className="w-4 h-4 rounded-full animate-pulse bg-indigo-500"></div>
    <div className="w-4 h-4 rounded-full animate-pulse bg-indigo-500" style={{ animationDelay: '0.2s' }}></div>
    <div className="w-4 h-4 rounded-full animate-pulse bg-indigo-500" style={{ animationDelay: '0.4s' }}></div>
    <span className="ml-2 text-slate-600 dark:text-slate-300">Contacting backend...</span>
  </div>
);

const ParsedRecipeDisplay: React.FC<{ recipe: Omit<Recipe, 'id'> }> = ({ recipe }) => (
    <div className="mt-6 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-inner space-y-4">
        <h3 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{recipe.name}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">By: {recipe.author}</p>
        
        <div>
            <h4 className="font-semibold text-lg text-slate-700 dark:text-slate-200 mb-2">Ingredients</h4>
            <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
                {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
        </div>
        
        <div>
            <h4 className="font-semibold text-lg text-slate-700 dark:text-slate-200 mb-2">Instructions</h4>
            <ol className="list-decimal list-inside space-y-2 text-slate-600 dark:text-slate-300">
                {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
        </div>
        
        {recipe.nutrition && (
            <div>
                <h4 className="font-semibold text-lg text-slate-700 dark:text-slate-200 mb-2">Nutrition Facts</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                    <p><span className="font-medium text-slate-500 dark:text-slate-400">Calories:</span> {recipe.nutrition.calories}</p>
                    <p><span className="font-medium text-slate-500 dark:text-slate-400">Protein:</span> {recipe.nutrition.protein}</p>
                    <p><span className="font-medium text-slate-500 dark:text-slate-400">Carbs:</span> {recipe.nutrition.carbs}</p>
                    <p><span className="font-medium text-slate-500 dark:text-slate-400">Fat:</span> {recipe.nutrition.fat}</p>
                </div>
            </div>
        )}

        {recipe.notes && (
            <div>
                <h4 className="font-semibold text-lg text-slate-700 dark:text-slate-200 mb-2">Notes</h4>
                <p className="text-slate-600 dark:text-slate-300 italic">{recipe.notes}</p>
            </div>
        )}
    </div>
);


const RecipeParser: React.FC<RecipeParserProps> = ({ onSaveRecipe, isLoggedIn }) => {
  const [inputUrl, setInputUrl] = useState('');
  const [parsedRecipe, setParsedRecipe] = useState<Omit<Recipe, 'id'> | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleParse = async () => {
    if (!inputUrl.trim()) {
      setError('Please enter a recipe URL first.');
      return;
    }
     try {
        new URL(inputUrl);
    } catch (_) {
        setError('Please enter a valid URL.');
        return;
    }

    setIsLoading(true);
    setError(null);
    setParsedRecipe(null);

    try {
      // Call the (simulated) backend service to scrape and parse the recipe
      const result = await scrapeRecipe(inputUrl);
      setParsedRecipe(result);
    } catch (err) {
      let errorMessage = 'An unknown error occurred.';
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSave = () => {
    if (parsedRecipe) {
      onSaveRecipe(parsedRecipe);
      setParsedRecipe(null);
      setInputUrl('');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Parse Recipe From URL</h2>
      <p className="text-slate-600 dark:text-slate-300 mb-4">Enter the URL of a recipe page and our backend will scrape and structure it for you.</p>
      
      <input
        type="url"
        value={inputUrl}
        onChange={(e) => setInputUrl(e.target.value)}
        placeholder="https://www.example.com/your-favorite-recipe"
        className="w-full p-4 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        disabled={isLoading}
        aria-label="Recipe URL input"
      />
      
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={handleParse}
          disabled={isLoading || !inputUrl.trim()}
          className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center cursor-pointer"
        >
          {isLoading ? <LoadingSpinner /> : 'Parse Recipe'}
        </button>
        
        {parsedRecipe && (
          <button
            onClick={handleSave}
            disabled={!isLoggedIn}
            className="w-full sm:w-auto px-6 py-3 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors duration-200"
            title={!isLoggedIn ? "You must be logged in to save" : "Save this recipe"}
          >
            Save Recipe
          </button>
        )}
      </div>

      {!isLoggedIn && parsedRecipe && (
        <p className="text-sm text-yellow-600 dark:text-yellow-400 mt-3 text-center sm:text-right">Please log in to save the parsed recipe.</p>
      )}

      {error && <p className="mt-4 text-red-500 bg-red-100 dark:bg-red-900/50 p-3 rounded-md">{error}</p>}
      
      {parsedRecipe && <ParsedRecipeDisplay recipe={parsedRecipe} />}
    </div>
  );
};

export default RecipeParser;