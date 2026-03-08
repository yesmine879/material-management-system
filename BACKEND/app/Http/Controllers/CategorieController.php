<?php

namespace App\Http\Controllers;

use App\Models\Categorie;
use Illuminate\Http\Request;

class CategorieController extends Controller
{
    // GET /api/categories?q=...&per_page=...
    public function index(Request $request)
    {
        $q = $request->query('q');
        $perPage = (int) $request->query('per_page', 0);

        $query = Categorie::query()->latest('id');

        if ($q) {
            $query->where(function ($sub) use ($q) {
                $sub->where('nom', 'like', "%{$q}%")
                    ->orWhere('description', 'like', "%{$q}%");
            });
        }

        if ($perPage > 0) {
            return response()->json($query->paginate($perPage));
        }
        return response()->json($query->get());
    }

    // POST /api/categories
    public function store(Request $request)
    {
        $data = $request->validate([
            'nom'         => 'required|string|max:120|unique:categories,nom',
            'description' => 'nullable|string',
        ]);

        $categorie = Categorie::create($data);
        return response()->json($categorie, 201);
    }

    // GET /api/categories/{categorie}
    public function show(Categorie $categorie)
    {
        return response()->json($categorie);
    }

    // PUT/PATCH /api/categories/{categorie}
    public function update(Request $request, Categorie $categorie)
    {
        $data = $request->validate([
            'nom'         => 'required|string|max:120|unique:categories,nom,' . $categorie->id,
            'description' => 'nullable|string',
        ]);

        $categorie->update($data);
        return response()->json($categorie); // 200
    }

    // DELETE /api/categories/{categorie}
    public function destroy(Categorie $categorie)
    {
        $categorie->delete();
        return response()->noContent(); // 204
    }

    // 🔹 GET /api/categories/{id}/articles
    public function articles($id)
    {
        $categorie = Categorie::findOrFail($id);
        // يرجّع كل articles مع fournisseur مربوط
        $articles = $categorie->articles()->with('fournisseur')->get();

        return response()->json($articles, 200);
    }
}
