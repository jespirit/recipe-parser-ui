# Gemini Recipe Parser AI Coding Conventions

This document provides AI-driven development conventions for the Gemini Recipe Parser codebase.

## Project Overview & Architecture

This is a React (Vite) single-page application that allows users to parse recipes from URLs or text, view them, and save them. The application uses Tailwind CSS for styling.

The architecture is primarily frontend-based with key logic separated into services.

-   **`pages/`**: Contains top-level components for each route (e.g., `HomePage.tsx`, `LoginPage.tsx`).
-   **`components/`**: Contains reusable UI components used across pages. The core user interactions happen in `RecipeParser.tsx` (inputting a URL) and `RecipeList.tsx` (viewing saved recipes).
-   **`services/`**: Handles all external communication. This is the most important directory for understanding business logic.
-   **`context/`**: Manages global state, specifically authentication via `AuthContext.tsx`.
-   **`hooks/`**: Contains reusable hooks, like `useLocalStorage.ts` for persisting recipes.

## Authentication

-   **Authentication State**: Global authentication state is managed by `AuthContext.tsx`. Use the `useAuth()` hook in any component that needs to know the user's login status or identity.
-   **Authenticated API Calls**: The `services/recipeApi.ts` file exports a pre-configured `axios` instance. This instance automatically includes the user's authentication token in the headers. **Always use this `recipeApi` instance for making requests to the backend.**
-   **Login/Logout Flow**: The `AuthContext` provides `login()` and `logout()` functions. The actual API calls for authentication are in `services/authService.ts`. Components should call the context methods, which in turn may use the service.

## Core Feature: Recipe Parsing

There are two distinct methods for parsing recipes:

1.  **Backend URL Scraping**: The primary method. The `services/recipeScraperService.ts` contains the `scrapeRecipe` function, which sends a URL to our backend at `/api/recipescraper/scrape`. The backend is responsible for fetching the URL content and returning a structured `Recipe` object.

    ```typescript
    // Example from services/recipeScraperService.ts
    import recipeApi from './recipeApi';
    // ...
    export const scrapeRecipe = async (url: string): Promise<Recipe> => {
      const response = await recipeApi.post<Recipe>('/api/recipescraper/scrape', { url });
      return response.data;
    };
    ```

2.  **Client-side Text Parsing with Gemini**: The `services/geminiService.ts` uses the `@google/genai` SDK to parse raw text into a structured `Recipe` object. This is used when the user pastes recipe text directly, not when they provide a URL.

## Developer Workflow

-   **Running the App**:
    1.  Ensure you have a `.env.local` file in the root directory.
    2.  Add your Gemini API key to it: `GEMINI_API_KEY=your_key_here`.
    3.  Run `npm install` to install dependencies.
    4.  Run `npm run dev` to start the local development server.

-   **Dependencies**: The project uses `axios` for HTTP requests, `react-router-dom` for routing, and `@google/genai` for interacting with the Gemini API.

## Key Files to Reference

-   **Routing**: `App.tsx` defines all application routes.
-   **Global State**: `context/AuthContext.tsx` for user session management.
-   **API Configuration**: `services/recipeApi.ts` for the base `axios` instance.
-   **Types**: `types.ts` contains the core `Recipe` type and other shared interfaces.
-   **Main Page**: `pages/HomePage.tsx` is the central hub of the application after login.
