<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    /**
     * 📌 جلب جميع المقالات — يرجّع Array مباشرة
     */
    public function index()
    {
        return Article::with(['categorie', 'fournisseur'])->get();
    }

    /**
     * 📌 إنشاء مقال جديد
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom'            => 'required|string|max:255',
            'description'    => 'nullable|string',
            'quantite_stock' => 'required|integer|min:0',
            'prix'           => 'required|numeric|min:0',
            'categorie_id'   => 'required|exists:categories,id',
            'fournisseur_id' => 'required|exists:fournisseurs,id',
        ]);

        $article = Article::create($validated);

        // نرجع الـ resource مباشرة (مع العلاقات) و status 201
        return response()->json(
            $article->load(['categorie', 'fournisseur']),
            201
        );
    }

    /**
     * 📌 عرض مقال واحد
     */
    public function show($id)
    {
        $article = Article::with(['categorie', 'fournisseur'])->findOrFail($id);
        return response()->json($article, 200);
    }

    /**
     * 📌 تحديث مقال
     */
    public function update(Request $request, $id)
    {
        $article = Article::findOrFail($id);

        $validated = $request->validate([
            'nom'            => 'sometimes|required|string|max:255',
            'description'    => 'nullable|string',
            'quantite_stock' => 'sometimes|required|integer|min:0',
            'prix'           => 'sometimes|required|numeric|min:0',
            'categorie_id'   => 'sometimes|required|exists:categories,id',
            'fournisseur_id' => 'sometimes|required|exists:fournisseurs,id',
        ]);

        $article->update($validated);

        return response()->json(
            $article->load(['categorie', 'fournisseur']),
            200
        );
    }

    /**
     * 📌 حذف مقال
     */
    public function destroy($id)
    {
        $article = Article::findOrFail($id);
        $article->delete();

        return response()->json(['message' => '🗑️ Article supprimé avec succès'], 200);
    }
    public function indexResponsable()
    {
        // retourne tous les articles avec relations utiles (catégorie, fournisseur)
        return Article::with(['categorie', 'fournisseur'])->get();
    }

}
