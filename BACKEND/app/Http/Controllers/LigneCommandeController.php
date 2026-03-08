<?php

namespace App\Http\Controllers;

use App\Models\Commande;
use App\Models\LigneCommande;
use Illuminate\Http\Request;

class LigneCommandeController extends Controller
{
    // POST /api/commandes/{commande}/lignes
    public function store(Request $request, Commande $commande)
    {
        $data = $request->validate([
            'article_id'    => 'required|exists:articles,id',
            'quantite'      => 'required|integer|min:1',
            'prix_unitaire' => 'required|numeric|min:0',
        ]);

        $ligne = $commande->lignes()->create($data);
        $commande->load('lignes.article');
        $commande->setAttribute('total', $commande->total);
        return response()->json(['commande'=>$commande, 'ligne'=>$ligne], 201);
    }

    // PUT /api/lignes-commandes/{id}
    public function update(Request $request, LigneCommande $lignes_commande)
    {
        $data = $request->validate([
            'quantite'      => 'sometimes|integer|min:1',
            'prix_unitaire' => 'sometimes|numeric|min:0',
        ]);

        $lignes_commande->fill($data)->save();
        $lignes_commande->commande->load('lignes.article');
        $lignes_commande->commande->setAttribute('total', $lignes_commande->commande->total);

        return ['ligne'=>$lignes_commande, 'commande_total'=>$lignes_commande->commande->total];
    }

    // DELETE /api/lignes-commandes/{id}
    public function destroy(LigneCommande $lignes_commande)
    {
        $commande = $lignes_commande->commande;
        $lignes_commande->delete();
        $commande->refresh()->load('lignes.article');
        return ['commande_total'=>$commande->total];
    }
}
