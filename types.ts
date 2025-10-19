
export interface Recipe {
  id: string;
  name: string;
  author: string;
  ingredients: string[];
  instructions: string[];
  nutrition: {
    calories: string;
    protein: string;
    carbs: string;
    fat: string;
  };
  notes: string;
}
