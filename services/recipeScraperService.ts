import recipeApi from './recipeApi'; // Import our pre-configured axios instance
import type { Recipe } from '../types';

// Define the shape of the request body for the scrape endpoint
interface ScrapeRequest {
  url: string;
}

/**
 * Posts a URL to the backend scraper endpoint.
 * @param url The URL of the recipe to scrape.
 * @returns A Promise that resolves with the parsed recipe data.
 * @throws Will throw an error if the API call fails.
 */
export const scrapeRecipe = async (url: string): Promise<Recipe> => {
  try {
    const requestBody: ScrapeRequest = { url };
    
    // Use our 'api' instance to make the POST request
    // The base URL and auth token are handled automatically!
    const response = await recipeApi.post<Recipe>('/api/recipescraper/scrape', requestBody);

    // Axios wraps the response in a 'data' property
    return response.data;
  } catch (error) {
    // Log the error and re-throw it so the component can handle it
    console.error('Error scraping recipe:', error);
    throw error;
  }
};