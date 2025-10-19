import type { Recipe } from '../types';

// This is a mock function to simulate a backend API call.
// In a real application, this would make a fetch request to your backend endpoint,
// e.g., `fetch('/api/scrape-recipe', { method: 'POST', body: JSON.stringify({ url }) })`
export const scrapeRecipeFromUrl = async (url: string): Promise<Omit<Recipe, 'id'>> => {
  console.log(`Simulating backend request for URL: ${url}`);

  // Simulate network delay to mimic a real API call
  await new Promise(resolve => setTimeout(resolve, 1500));

  // In a real scenario, the backend would scrape the URL, parse it (perhaps using Gemini),
  // and return the structured JSON. Here, we return a mock recipe object to
  // simulate a successful response from that backend.
  if (url.includes('error')) {
      throw new Error("The backend failed to scrape this URL. It might be invalid or inaccessible.");
  }
  
  return {
    name: "Mocked Chocolate Chip Cookies",
    author: "Backend Scraper Service",
    ingredients: [
      "1 cup (2 sticks) unsalted butter, softened",
      "3/4 cup granulated sugar",
      "3/4 cup packed brown sugar",
      "1 teaspoon vanilla extract",
      "2 large eggs",
      "2 1/4 cups all-purpose flour",
      "1 teaspoon baking soda",
      "1 teaspoon salt",
      "2 cups high-quality chocolate chips"
    ],
    instructions: [
      "Preheat oven to 375°F (190°C).",
      "In a large bowl, cream together the butter, granulated sugar, and brown sugar until light and fluffy.",
      "Beat in the vanilla and eggs, one at a time.",
      "In a separate bowl, whisk together the flour, baking soda, and salt. Gradually add to the wet ingredients and mix until just combined.",
      "Stir in the chocolate chips.",
      "Drop by rounded tablespoons onto ungreased baking sheets.",
      "Bake for 10 to 12 minutes, or until golden brown.",
      "Let cool on baking sheets for a few minutes before transferring to wire racks to cool completely."
    ],
    nutrition: {
      calories: "250 kcal",
      protein: "3g",
      carbs: "30g",
      fat: "15g"
    },
    notes: "This recipe data was processed and returned by our powerful backend service. For best results, use high-quality chocolate chips."
  };
};