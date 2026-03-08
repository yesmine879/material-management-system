<?php

namespace App\Http\Controllers;

use App\Models\Commande;
use App\Models\LigneCommande;
use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CommandeController extends Controller
{
    // GET /api/commandes
    public function index()
    {
        $commandes = Commande::with(['lignes.article','user'])
            ->latest()->get();

        $commandes->each(fn($c) => $c->setAttribute('total', $c->total));
        return response()->json($commandes, 200);
    }

    // GET /api/commandes/{commande}
    public function show(Commande $commande)
    {
        $commande->load(['lignes.article','user']);
        $commande->setAttribute('total', $commande->total);
        return response()->json($commande, 200);
    }

    // POST /api/commandes
    public function store(Request $request)
    {
        $validated = $request->validate([
            'date_commande'          => 'required|date',
            'user_id'                => 'nullable|exists:users,id',
            'lignes'                 => 'required|array|min:1',
            'lignes.*.article_id'    => 'required|exists:articles,id',
            'lignes.*.quantite'      => 'required|integer|min:1',
            'lignes.*.prix_unitaire' => 'required|numeric|min:0',
        ]);

        return DB::transaction(function () use ($validated) {
            $commande = Commande::create([
                'date_commande' => $validated['date_commande'],
                'statut'        => 'pending',
                'user_id'       => $validated['user_id'] ?? null,
            ]);

            foreach ($validated['lignes'] as $l) {
                LigneCommande::create([
                    'commande_id'   => $commande->id,
                    'article_id'    => $l['article_id'],
                    'quantite'      => $l['quantite'],
                    'prix_unitaire' => $l['prix_unitaire'],
                ]);
            }

            $commande->load(['lignes.article','user']);
            $commande->setAttribute('total', $commande->total);
            return response()->json($commande, 201);
        });
    }

    // PUT/PATCH /api/commandes/{commande}
    public function update(Request $request, Commande $commande)
    {
        $data = $request->validate([
            'date_commande' => 'sometimes|date',
            'statut'        => 'sometimes|in:pending,prepared,delivered,cancelled',
            'user_id'       => 'sometimes|integer|exists:users,id',
            'total'         => 'sometimes|numeric|min:0',
        ]);

        if (isset($data['statut'])) {
            return $this->applyStatus($commande, $data['statut']);
        }

        $commande->update($data);
        $commande->load(['lignes.article','user']);
        $commande->setAttribute('total', $commande->total);
        return response()->json($commande, 200);
    }

    // PATCH /api/commandes/{commande}/valider
    public function valider(Commande $commande)
    {
        if ($commande->statut !== 'pending') {
            return response()->json(['message' => 'Valider possible seulement si statut = pending'], 409);
        }
        return $this->applyStatus($commande, 'prepared');
    }

    // PATCH /api/commandes/{commande}/annuler
    public function annuler(Commande $commande)
    {
        if (!in_array($commande->statut, ['pending','prepared'], true)) {
            return response()->json(['message' => 'Annuler possible seulement si statut = pending ou prepared'], 409);
        }
        return $this->applyStatus($commande, 'cancelled');
    }

    // PATCH /api/commandes/{commande}/cloturer
    public function cloturer(Commande $commande)
    {
        if ($commande->statut === 'delivered') {
            return response()->json(['message' => 'Cette commande est déjà livrée'], 409);
        }
        if ($commande->statut !== 'prepared') {
            return response()->json(['message' => 'Clôturer possible seulement si statut = prepared'], 409);
        }

        return DB::transaction(function () use ($commande) {
            $commande->load(['lignes.article']);

            // Vérification des stocks
            $shortages = [];
            foreach ($commande->lignes as $l) {
                $article = $l->article;
                $current = (int)$article->quantite_stock;
                $needed  = (int)$l->quantite;

                if ($current < $needed) {
                    $shortages[] = [
                        'article_id' => $article->id,
                        'article'    => $article->nom,
                        'stock'      => $current,
                        'needed'     => $needed,
                    ];
                }
            }

            if (!empty($shortages)) {
                return response()->json([
                    'message'   => 'Stock insuffisant pour certains articles',
                    'shortages' => $shortages,
                ], 422);
            }

            // Décrémentation des stocks
            foreach ($commande->lignes as $l) {
                $article = $l->article;
                $article->quantite_stock -= (int)$l->quantite;
                $article->save();
            }

            $commande->update(['statut' => 'delivered']);
            $commande->load(['lignes.article','user']);
            $commande->setAttribute('total', $commande->total);
            return response()->json($commande, 200);
        });
    }

    // GET /api/commandes/status/{statut}
    public function byStatus($statut)
    {
        $commandes = Commande::where('statut', $statut)
            ->with(['lignes.article','user'])
            ->latest()->get();

        $commandes->each(fn($c) => $c->setAttribute('total', $c->total));
        return response()->json($commandes, 200);
    }

    // GET /api/stats/cards
    public function cards()
    {
        return response()->json([
            'total_commandes' => Commande::count(),
            'pending'   => Commande::where('statut','pending')->count(),
            'prepared'  => Commande::where('statut','prepared')->count(),
            'delivered' => Commande::where('statut','delivered')->count(),
            'cancelled' => Commande::where('statut','cancelled')->count(),
        ], 200);
    }

    // DELETE /api/commandes/{commande}
    public function destroy(Commande $commande)
    {
        $commande->delete();
        return response()->noContent();
    }

    // Helper
    private function applyStatus(Commande $commande, string $newStatus)
    {
        $allowed = [
            'pending'   => ['prepared','cancelled'],
            'prepared'  => ['delivered','cancelled'],
            'delivered' => [],
            'cancelled' => [],
        ];

        $from = $commande->statut;
        if (!in_array($newStatus, $allowed[$from] ?? [], true)) {
            return response()->json([
                'message' => "Transition invalide de $from vers $newStatus"
            ], 409);
        }

        if ($newStatus === 'delivered') {
            return $this->cloturer($commande);
        }

        $commande->update(['statut' => $newStatus]);
        $commande->load(['lignes.article','user']);
        $commande->setAttribute('total', $commande->total);
        return response()->json($commande, 200);
    }
}
