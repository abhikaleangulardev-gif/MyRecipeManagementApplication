export interface Recipe {
  id?: string; // Make optional
  recipename: string;
  recipeimage: string;
  recipetype: string;
  recipecuisine: string;
  recipeprice: number;
  recipedescription: string;
  recipeIngredients: RecipeIngredient[];
}

export interface RecipeIngredient {
  ingredientname: string;
  ingredientquantity: string;
  ingredientprice: number;
  ingredientbrand: string;
  ingredientimage: string;
}
