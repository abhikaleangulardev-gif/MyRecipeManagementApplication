import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginPagesComponent } from './pages/login-pages/login-pages.component';
import { RegisterPagesComponent } from './pages/register-pages/register-pages.component';
import { RecipeFormComponent } from './component/recipe-form/recipe-form.component';
import { RecipeDetailsComponent } from './component/recipe-details/recipe-details.component';
import { authCanActivateGuard } from './guards/auth-can-activate.guard';
import { RecipeIngredientDetailsComponent } from './component/recipe-ingredient-details/recipe-ingredient-details.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginPagesComponent },
  { path: 'register', component: RegisterPagesComponent },
  { path: 'recipe-form', component: RecipeFormComponent,canActivate:[authCanActivateGuard]},
  { path: 'recipe-details', component: RecipeDetailsComponent,canActivate:[authCanActivateGuard] },
  { path: 'recipe-Ingredient', component: RecipeIngredientDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
