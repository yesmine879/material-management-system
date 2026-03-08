<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategorieController;
use App\Http\Controllers\FournisseurController;
use App\Http\Controllers\ArticleController;
use App\Http\Controllers\CommandeController;
use App\Http\Controllers\LigneCommandeController;

/*
|--------------------------------------------------------------------------
| Auth
|--------------------------------------------------------------------------
*/
Route::post('/login',  [AuthController::class, 'login'])->name('auth.login');
Route::post('/logout', [AuthController::class, 'logout'])->name('auth.logout');
Route::get('/me', fn () => response()->json(null))->name('auth.me');

/*
|--------------------------------------------------------------------------
| Référentiels (CRUD complet)
|--------------------------------------------------------------------------
*/
Route::apiResource('categories', CategorieController::class)
    ->parameters(['categories' => 'categorie']);

Route::apiResource('fournisseurs', FournisseurController::class);
Route::apiResource('articles',     ArticleController::class);

/* 🔹 Articles d’une catégorie */
Route::get('categories/{id}/articles', [CategorieController::class, 'articles'])
    ->name('categories.articles');

/*
|--------------------------------------------------------------------------
| Commandes & Lignes
|--------------------------------------------------------------------------
*/
Route::apiResource('commandes',        CommandeController::class);
Route::apiResource('lignes-commandes', LigneCommandeController::class);

/* ---- Actions personnalisées sur Commandes ---- */
Route::patch('commandes/{commande}/valider',  [CommandeController::class, 'valider'])
    ->name('commandes.valider');
Route::patch('commandes/{commande}/annuler',  [CommandeController::class, 'annuler'])
    ->name('commandes.annuler');
Route::patch('commandes/{commande}/cloturer', [CommandeController::class, 'cloturer'])
    ->name('commandes.cloturer');

/* ---- Filtres Commandes ---- */
Route::get('commandes/status/{statut}', [CommandeController::class, 'byStatus'])
    ->name('commandes.byStatus');
Route::get('commandes/by-type/{type}', [CommandeController::class, 'byType'])
    ->where('type', 'IN|OUT')
    ->name('commandes.byType');

/*
|--------------------------------------------------------------------------
| Stats
|--------------------------------------------------------------------------
*/
Route::get('stats/cards', [CommandeController::class, 'cards'])->name('stats.cards');

/*
|--------------------------------------------------------------------------
| Lecture seule pour Responsable (Read-Only)
|--------------------------------------------------------------------------
*/
// Articles
Route::get('responsable/articles', [ArticleController::class, 'indexResponsable'])
    ->name('responsable.articles');

// Fournisseurs
Route::get('responsable/fournisseurs', [FournisseurController::class, 'indexResponsable'])
    ->name('responsable.fournisseurs');

/*
|--------------------------------------------------------------------------
| Fallback (404 propre)
|--------------------------------------------------------------------------
*/
Route::fallback(function () {
    return response()->json(['message' => 'Route not found'], 404);
});
