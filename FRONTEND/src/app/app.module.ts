import {LOCALE_ID , NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import localeFr from '@angular/common/locales/fr';
import { registerLocaleData } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/login/login.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { ResponsableDashboardComponent } from './pages/responsable-dashboard/responsable-dashboard.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { TopbarComponent } from './components/topbar/topbar.component';
import { CategoriesComponent } from './pages/categories/categories.component';
import { ArticlesComponent } from './pages/articles/articles.component';
import { FournisseursComponent } from './pages/fournisseurs/fournisseurs.component';
import { CommandesComponent } from './pages/commandes/commandes.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { Sidebar1Component } from './components/sidebar1/sidebar1.component';
import { Topbar1Component } from './components/topbar1/topbar1.component';
import { ResponsableCommandesComponent } from './pages/responsable-commandes/responsable-commandes.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Dashboard1Component } from './pages/dashboard1/dashboard1.component';
import { Fournisseurs1Component } from './pages/fournisseurs1/fournisseurs1.component';
import { Articles1Component } from './pages/articles1/articles1.component';


registerLocaleData(localeFr);

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    AdminDashboardComponent,
    ResponsableDashboardComponent,
    SidebarComponent,
    TopbarComponent,
    CategoriesComponent,
    ArticlesComponent,
    FournisseursComponent,
    CommandesComponent,
    DashboardComponent,
    Sidebar1Component,
    Topbar1Component,
    ResponsableCommandesComponent,
    Dashboard1Component,
    Fournisseurs1Component,
    Articles1Component
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule, // ✅ ajoute ceci
    AppRoutingModule, NgbModule
  ],
  providers: [{ provide: LOCALE_ID, useValue: 'fr' } ],
  bootstrap: [AppComponent]
})
export class AppModule { }
