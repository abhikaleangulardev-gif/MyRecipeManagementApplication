import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Recipe } from '../interface/recipe';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  myRecipeApiUrls: string = 'https://recipemangementapplication-default-rtdb.firebaseio.com/recipeDetails.json';
  constructor(private http: HttpClient) { }

  postRecipeDetailsList(recipedetails: Recipe) {
    return this.http.post(this.myRecipeApiUrls, recipedetails)
  }

  getRecipeDetailsList() {
    return this.http.get(this.myRecipeApiUrls).pipe(
      map((recipedata: any) => {
        return Object.keys(recipedata).map((key: string) => ({
          id: key,                // <-- Firebase key
          ...recipedata[key]      // <-- recipe actual data
        }));
      })
    );
  }


  putRecipeDetailsList(id: string, recipe: Recipe) {
    return this.http.put(`https://recipemangementapplication-default-rtdb.firebaseio.com/recipeDetails/${id}.json`, recipe);
  }

  deleteRecipeDetailsList(id: any) {
    return this.http.delete(`https://recipemangementapplication-default-rtdb.firebaseio.com/recipeDetails/${id}.json`);
  }
}

