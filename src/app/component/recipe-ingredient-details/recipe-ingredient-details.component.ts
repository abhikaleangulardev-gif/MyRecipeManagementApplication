import { Component, OnInit } from '@angular/core';
import { Recipe } from '../../interface/recipe';
import { RecipeService } from '../../service/recipe.service';

@Component({
  selector: 'app-recipe-ingredient-details',
  standalone: false,
  templateUrl: './recipe-ingredient-details.component.html',
  styleUrl: './recipe-ingredient-details.component.css'
})
export class RecipeIngredientDetailsComponent implements OnInit {
  recipe: any;
  Math = Math;
  
  constructor(private recipeservice:RecipeService) { }
  
  ngOnInit(): void {
    this.recipe = history.state.recipe;
    console.log(this.recipe);
  }

  // Calculate total ingredients price
  getTotalIngredientsPrice(): number {
    if (!this.recipe?.recipeIngredients) return 0;
    return this.recipe.recipeIngredients.reduce((total: number, ingredient: any) => {
      return total + (ingredient.ingredientprice * ingredient.ingredientquantity);
    }, 0);
  }

  // Calculate savings
  getSavings(): number {
    if (!this.recipe?.recipeprice) return 0;
    const totalIngredients = this.getTotalIngredientsPrice();
    return totalIngredients - parseFloat(this.recipe.recipeprice);
  }
}