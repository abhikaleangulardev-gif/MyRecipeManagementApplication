import { Component, OnInit } from '@angular/core';
import { Form, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RecipeService } from '../../service/recipe.service';
import { Router } from '@angular/router';
import { Recipe, RecipeIngredient } from '../../interface/recipe';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-recipe-form',
  standalone: false,
  templateUrl: './recipe-form.component.html',
  styleUrls: ['./recipe-form.component.css']
})
export class RecipeFormComponent implements OnInit {
  myRecipeDetailsForm!: FormGroup;

  // update index number save:-
  myUpdateRecipeData: any;

  //change to the button content as well as color;
  isRecipebuttonTextChange: boolean = false;

  constructor(private fb: FormBuilder, private recipeservice: RecipeService, private router: Router, private messageservice: MessageService) { }

  ngOnInit(): void {
    this.initialRecipeForm();

    // Get both recipe data AND id from navigation state
    const data = history.state.recipeData;

    if (data) {
      this.updateRecipeInformation(data);
    }
  }

  initialRecipeForm() {
    this.myRecipeDetailsForm = this.fb.group({
      recipename: this.fb.control('', Validators.required),
      recipeimage: this.fb.control('', Validators.required),
      recipetype: this.fb.control('', Validators.required),
      recipecuisine: this.fb.control('', Validators.required),
      recipeprice: this.fb.control('', Validators.required),
      recipedescription: this.fb.control('', Validators.required),
      recipeIngredients: this.fb.array([])
    });
  }

  // getting ingredients form  array

  get ingredientFormArray() {
    return this.myRecipeDetailsForm.get('recipeIngredients') as FormArray;
  }

  // we can create in Ingredients All control 
  createIngredientsForm(): FormGroup {
    return this.fb.group({
      ingredientname: this.fb.control('', Validators.required),
      ingredientquantity: this.fb.control('', Validators.required),
      ingredientprice: this.fb.control('', Validators.required),
      ingredientbrand: this.fb.control('', Validators.required),
      ingredientimage: this.fb.control('', Validators.required),
    })
  }


  // Add Ingredients
  onAddIngredient() {
    this.ingredientFormArray.push(this.createIngredientsForm());
  }

  // delete ingredients
  onDeleteIngredient(index: number) {
    this.ingredientFormArray.removeAt(index);
  }


  // submit forms
  onSubmitRecipeForm() {
    const payload = this.myRecipeDetailsForm.value;

    if (this.myUpdateRecipeData?.id) {
      // Use the stored Firebase ID for update
      this.recipeservice.putRecipeDetailsList(this.myUpdateRecipeData.id, payload)
        .subscribe(() => {
          alert("Recipe updated successfully!");
          this.messageservice.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Recipe updated successfully!'
          })
          this.router.navigate(['/recipe-details']);
        });
    } else {
      // New recipe creation
      this.recipeservice.postRecipeDetailsList(payload).subscribe((res: any) => {
        // Save Firebase ID
        const firebaseId = res.name;
        this.recipeservice.putRecipeDetailsList(firebaseId, {
          id: firebaseId,
          ...payload
        }).subscribe({
          next: (_response: any) => {
            console.log(_response);
            this.messageservice.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Recipe Submit Successfully!'
            });
            this.router.navigate(['/recipe-details']);
          }
        });
      });
    }
  }


  // Update Recipe Information details
  updateRecipeInformation(recipe: any) {
    if (!recipe) return;

    this.isRecipebuttonTextChange = true;
    this.myUpdateRecipeData = recipe;

    // Set main fields
    this.myRecipeDetailsForm.patchValue({
      recipename: recipe.recipename,
      recipeimage: recipe.recipeimage,
      recipetype: recipe.recipetype,
      recipecuisine: recipe.recipecuisine,
      recipeprice: recipe.recipeprice,
      recipedescription: recipe.recipedescription,
    });

    // Clear old ingredients
    this.ingredientFormArray.clear();

    // Add each ingredient
    recipe.recipeIngredients.forEach((ing: any) => {
      this.ingredientFormArray.push(
        this.fb.group({
          ingredientname: [ing.ingredientname],
          ingredientquantity: [ing.ingredientquantity],
          ingredientprice: [ing.ingredientprice],
          ingredientbrand: [ing.ingredientbrand],
          ingredientimage: [ing.ingredientimage],
        })
      );
    });
  }



  // Reset Form
  onResetRecipeForm() {
    this.myRecipeDetailsForm.reset();
    const myIngredientControl = this.ingredientFormArray;
    myIngredientControl.clear();
    this.isRecipebuttonTextChange = false;
  }

}
