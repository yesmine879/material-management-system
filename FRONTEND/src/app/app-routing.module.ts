import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// 📦 Importation des composants
import { LoginComponent } from './pages/login/login.component';

// ======================
// 🧑‍💼 ADMIN
// ======================
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CategoriesComponent } from './pages/categories/categories.component';
import { ArticlesComponent } from './pages/articles/articles.component';
import { FournisseursComponent } from './pages/fournisseurs/fournisseurs.component';
import { CommandesComponent } from './pages/commandes/commandes.component';

// ======================
// 👷 RESPONSABLE
// ======================
import { ResponsableDashboardComponent } from './pages/responsable-dashboard/responsable-dashboard.component';
import { ResponsableCommandesComponent } from './pages/responsable-commandes/responsable-commandes.component';
import { Dashboard1Component } from './pages/dashboard1/dashboard1.component';
import { Fournisseurs1Component } from './pages/fournisseurs1/fournisseurs1.component';
import { Articles1Component } from './pages/articles1/articles1.component';
// ⚠️ TODO: créer ces composants séparés si يلزمك واجهة خاصة بالـ responsable
// import { ResponsableArticlesComponent } from './pages/responsable-articles/responsable-articles.component';
// import { ResponsableFournisseursComponent } from './pages/responsable-fournisseurs/responsable-fournisseurs.component';

const routes: Routes = [
  // ✅ Login
  { path: 'login', component: LoginComponent },

  // ======================
  // 🧑‍💼 ADMIN
  // ======================
  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'categories', component: CategoriesComponent },
      { path: 'articles', component: ArticlesComponent },
      { path: 'fournisseurs', component: FournisseursComponent },
      { path: 'commandes', component: CommandesComponent },
    ]
  },

  // ======================
  // 👷 RESPONSABLE
  // ======================
  {
    path: 'responsable-dashboard',
    component: ResponsableDashboardComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard1Component }, // افتراضي
      { path: 'commandes', component: ResponsableCommandesComponent },
      { path: 'articles', component: Articles1Component },
      { path: 'fournisseurs', component: Fournisseurs1Component },

      // décommente si عندك composants séparés
      // { path: 'articles', component: ResponsableArticlesComponent },
      // { path: 'fournisseurs', component: ResponsableFournisseursComponent },
    ]
  },

  // ✅ Redirection par défaut
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // 🔴 Route inconnue
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
