<?php

namespace App\Http\Controllers;

use App\Models\Fournisseur;
use Illuminate\Http\Request;

class FournisseurController extends Controller
{
    // GET /api/fournisseurs
    public function index()
    {
        return response()->json(Fournisseur::all(), 200);
    }

    // GET /api/fournisseurs/{id}
    public function show($id)
    {
        $fournisseur = Fournisseur::findOrFail($id);
        return response()->json($fournisseur, 200);
    }

    // POST /api/fournisseurs
    public function store(Request $request)
    {
        $data = $request->validate([
            'nom'       => 'required|string|max:255',
            'telephone' => 'nullable|string|max:30',
            'adresse'   => 'nullable|string|max:255',
            'email'     => 'nullable|email|max:255',
        ]);

        $fournisseur = Fournisseur::create($data);
        return response()->json($fournisseur, 201);
    }

    // PUT /api/fournisseurs/{id}
    public function update(Request $request, $id)
    {
        $fournisseur = Fournisseur::findOrFail($id);

        $data = $request->validate([
            'nom'       => 'required|string|max:255',
            'telephone' => 'nullable|string|max:30',
            'adresse'   => 'nullable|string|max:255',
            'email'     => 'nullable|email|max:255',
        ]);

        $fournisseur->update($data);
        return response()->json($fournisseur, 200);
    }

    // DELETE /api/fournisseurs/{id}
    public function destroy($id)
    {
        $fournisseur = Fournisseur::findOrFail($id);
        $fournisseur->delete();

        return response()->json(['message' => 'Fournisseur supprimé avec succès'], 200);
    }
    public function indexResponsable()
    {
        // retourne tous les fournisseurs
        return Fournisseur::all();
    }

}
