import { Component, OnInit } from '@angular/core';
import { Recipe } from '../../interface/recipe';
import { RecipeService } from '../../service/recipe.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-recipe-details',
  standalone: false,
  templateUrl: './recipe-details.component.html',
  styleUrl: './recipe-details.component.css'
})
export class RecipeDetailsComponent implements OnInit {
  myRecipeInformation: Recipe[] = [];
  myRecipeCuisineColor: string = ''
  constructor(private recipeservice: RecipeService, private router: Router, private activedRotue: ActivatedRoute, private messageservice: MessageService) { }

  ngOnInit(): void {
    this.getRecipeDetailslist();
  }

  // getting recipe
  getRecipeDetailslist() {
    this.recipeservice.getRecipeDetailsList().subscribe({
      next: (_recipe: Recipe[]) => {
        this.myRecipeInformation = _recipe;
        console.log(this.myRecipeInformation);
      }
    })
  }

  // update recipe
  onUpdateRecipeDetails(recipe: any) {
    this.router.navigate(['/recipe-form'], {
      state: { recipeData: recipe }
    });
  }

  onDeleteRecipeDetails(_recipe: Recipe) {
    this.recipeservice.deleteRecipeDetailsList(_recipe.id).subscribe({
      next: () => {

        // 🔥 Immediately update UI
        this.myRecipeInformation = this.myRecipeInformation.filter(
          (item) => item.id !== _recipe.id
        );

        this.messageservice.add({
          severity: 'success',
          summary: 'Success',
          detail: `Successfully deleted recipe ${_recipe.recipename}`
        });
      },
      error: (error: any) => console.log(error),
      complete: () => console.log('Successfully deleted recipe...')
    });
  }


  // display ingredient
  onDisplayIngredient(recipe: Recipe) {
    this.router.navigate(['/recipe-Ingredient'], {
      relativeTo: this.activedRotue,
      state: { recipe: recipe }
    })
  }
}
