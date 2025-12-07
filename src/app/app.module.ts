import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginPagesComponent } from './pages/login-pages/login-pages.component';
import { RecipeFormComponent } from './component/recipe-form/recipe-form.component';
import { RecipeDetailsComponent } from './component/recipe-details/recipe-details.component';
import { RegisterPagesComponent } from './pages/register-pages/register-pages.component';
import { HeaderPageComponent } from './pages/header-page/header-page.component';
import { ShortDescriptionPipe } from './pipe/short-description.pipe';
import { FocusElementDirective } from './directive/focus-element.directive';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// primeng
import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { MatButtonModule } from '@angular/material/button';
import { RecipeIngredientDetailsComponent } from './component/recipe-ingredient-details/recipe-ingredient-details.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginPagesComponent,
    RecipeFormComponent,
    RecipeDetailsComponent,
    RegisterPagesComponent,
    HeaderPageComponent,
    ShortDescriptionPipe,
    FocusElementDirective,
    RecipeIngredientDetailsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    MatButtonModule,
    ButtonModule,
    ToastModule
  ],
  providers: [
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          // This prevents PrimeNG from switching to Dark Mode automatically
          darkModeSelector: false
        }
      }
    }),
    MessageService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
