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
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
