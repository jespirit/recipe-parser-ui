import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import RecipeParser from '../components/RecipeParser';
import RecipeList from '../components/RecipeList';
import RecipeDetailModal from '../components/RecipeDetailModal';
import Pagination from '../components/Pagination';
import SearchBar from '../components/SearchBar';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Recipe, PaginatedResult } from '../types';
import recipeApi from '@/services/recipeApi';
import { logout as apiLogout } from '../services/authService'; // Import the new service function
import { useAuth } from '@/context/AuthContext';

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
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  // const [user, setUser] = useState<{ name?: string; firstName?: string; lastName?: string } | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pageSize = 10;
  // 2. Get the live login status from the context
  const { logout, isLoggedIn, user } = useAuth();

  const fetchRecipes = async (page: number, search?: string) => {
    setIsLoading(true);
    try {
      const params: { page: number; pageSize: number; search?: string } = {
        page,
        pageSize
      };
      
      if (search && search.trim() !== '') {
        params.search = search.trim();
      }
      
      const response = await recipeApi.get<PaginatedResult<Recipe>>('/api/recipes', {
        params
      });
      setRecipes(response.data.items);
      setTotalItems(response.data.totalItems);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      setRecipes([]);
      setTotalItems(0);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch recipes from backend when page changes or user logs in
  useEffect(() => {
    if (isLoggedIn) {
      fetchRecipes(currentPage, searchQuery);
    } else {
      setRecipes([]);
      setTotalItems(0);
    }
  }, [currentPage, isLoggedIn, searchQuery]);

  const handleLogout = async () => {
    // Call backend logout endpoint
    try {
      await apiLogout();
    } catch (e) {
      // Optionally handle error (e.g., network issues)
      console.error('handleLogout error:', e);
    }
    finally {
      logout();
      // setUser(null);
    }
  };

  const handleSaveRecipe = async (newRecipeData: Omit<Recipe, 'id'>) => {
    if (!isLoggedIn) {
        alert("Please log in to save recipes.");
        return;
    }
    try {
      await recipeApi.post('/api/recipes', newRecipeData);
      // Refresh the current page to show the new recipe
      fetchRecipes(currentPage, searchQuery);
    } catch (error) {
      console.error('Error saving recipe:', error);
      alert('Failed to save recipe. Please try again.');
    }
  };

  const handleDeleteRecipe = async (recipeId: string) => {
    if(window.confirm("Are you sure you want to delete this recipe?")) {
      try {
        await recipeApi.delete(`/api/recipes/${recipeId}`);
        // Refresh the current page
        fetchRecipes(currentPage, searchQuery);
      } catch (error) {
        console.error('Error deleting recipe:', error);
        alert('Failed to delete recipe. Please try again.');
      }
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(totalItems / pageSize);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} user={user} />

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="space-y-8">
          <RecipeParser onSaveRecipe={handleSaveRecipe} isLoggedIn={isLoggedIn} />

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4 border-b-2 border-indigo-200 dark:border-indigo-800 pb-4">
              <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
                My Saved Recipes {totalItems > 0 && `(${totalItems})`}
              </h2>
            </div>
            
            {/* Search Bar */}
            {(
              <div className="mb-6">
                <SearchBar 
                  onSearch={handleSearch} 
                  placeholder="Search recipes by name or ingredients (e.g., 'chicken beans')..." 
                />
                {searchQuery && (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    Searching for: <span className="font-medium text-indigo-600 dark:text-indigo-400">"{searchQuery}"</span>
                  </p>
                )}
              </div>
            )}
            
            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                <p className="mt-4 text-slate-600 dark:text-slate-400">Loading recipes...</p>
              </div>
            ) : (
              <>
                <RecipeList
                  recipes={recipes}
                  searchQuery={searchQuery}
                  onSelectRecipe={setSelectedRecipe}
                  onDeleteRecipe={handleDeleteRecipe}
                />
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>
        </div>
      </main>

      <RecipeDetailModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
    </div>
  );
}

export default HomePage;
