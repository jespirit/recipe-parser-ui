import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import RecipeParser from '../components/RecipeParser';
import RecipeList from '../components/RecipeList';
import RecipeDetailModal from '../components/RecipeDetailModal';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Recipe } from '../types';
import recipeApi from '@/services/recipeApi';
import { logout } from '../services/authService'; // Import the new service function

function parseJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name?: string; firstName?: string; lastName?: string } | null>(null);
  const [recipes, setRecipes] = useLocalStorage<Recipe[]>('recipes', []);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setIsLoggedIn(true);
      const payload = parseJwt(token);
      if (payload) {
        // console.log(payload);
        setUser({
          name: payload.name
        });
      }
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  }, []);

  const handleLoginToggle = () => {
    if (isLoggedIn) {
      // Sign out
      localStorage.removeItem('authToken');
      setIsLoggedIn(false);
      setUser(null);
    } else {
      setIsLoggedIn(true);
    }
  };

  const handleLogout = async () => {
    // Call backend logout endpoint
    try {
      await logout();
    } catch (e) {
      // Optionally handle error (e.g., network issues)
      console.error('handleLogout error:', e);
    }
    finally {
      localStorage.removeItem('authToken');
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  const handleSaveRecipe = (newRecipeData: Omit<Recipe, 'id'>) => {
    if (!isLoggedIn) {
        alert("Please log in to save recipes.");
        return;
    }
    const newRecipe: Recipe = {
      ...newRecipeData,
      id: new Date().toISOString(),
    };
    setRecipes([newRecipe, ...recipes]);
  };

  const handleDeleteRecipe = (recipeId: string) => {
    if(window.confirm("Are you sure you want to delete this recipe?")) {
        setRecipes(recipes.filter(r => r.id !== recipeId));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} user={user} />

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="space-y-8">
          <RecipeParser onSaveRecipe={handleSaveRecipe} isLoggedIn={isLoggedIn} />

          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white border-b-2 border-indigo-200 dark:border-indigo-800 pb-2">
              My Saved Recipes
            </h2>
            <RecipeList
              recipes={recipes}
              onSelectRecipe={setSelectedRecipe}
              onDeleteRecipe={handleDeleteRecipe}
            />
          </div>
        </div>
      </main>

      <RecipeDetailModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
    </div>
  );
}

export default HomePage;
