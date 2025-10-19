
import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: 'The name of the recipe.' },
    author: { type: Type.STRING, description: 'The author or source of the recipe. If not found, use "Unknown".' },
    ingredients: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A list of all ingredients with their quantities.'
    },
    instructions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'The step-by-step instructions for preparing the recipe.'
    },
    nutrition: {
      type: Type.OBJECT,
      properties: {
        calories: { type: Type.STRING, description: 'Estimated calories per serving. If not found, use "N/A".' },
        protein: { type: Type.STRING, description: 'Estimated protein per serving in grams. If not found, use "N/A".' },
        carbs: { type: Type.STRING, description: 'Estimated carbohydrates per serving in grams. If not found, use "N/A".' },
        fat: { type: Type.STRING, description: 'Estimated fat per serving in grams. If not found, use "N/A".' },
      },
      description: 'Nutritional information per serving.'
    },
    notes: { type: Type.STRING, description: 'Any additional notes, tips, or variations mentioned in the recipe text. If none, leave empty.' }
  },
  required: ['name', 'author', 'ingredients', 'instructions', 'nutrition', 'notes']
};


export const parseRecipeFromText = async (recipeText: string): Promise<Omit<Recipe, 'id'>> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Parse the following recipe text and extract the details according to the provided JSON schema. Be thorough and accurate. Here is the recipe text: \n\n${recipeText}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);
    
    // Ensure the structure matches Omit<Recipe, 'id'>
    return {
      name: parsedData.name || 'Untitled Recipe',
      author: parsedData.author || 'Unknown',
      ingredients: parsedData.ingredients || [],
      instructions: parsedData.instructions || [],
      nutrition: parsedData.nutrition || { calories: 'N/A', protein: 'N/A', carbs: 'N/A', fat: 'N/A' },
      notes: parsedData.notes || '',
    };
  } catch (error) {
    console.error("Error parsing recipe with Gemini API:", error);
    throw new Error("Failed to parse recipe. The AI model could not process the text provided.");
  }
};
