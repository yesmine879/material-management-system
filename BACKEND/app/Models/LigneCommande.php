<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LigneCommande extends Model
{
    protected $fillable = ['commande_id','article_id','quantite','prix_unitaire','total'];

    public function commande(): BelongsTo {
        return $this->belongsTo(Commande::class);
    }

    public function article(): BelongsTo {
        return $this->belongsTo(Article::class);
    }

    // يحسب total للـ ligne قبل الحفظ
    protected static function booted()
    {
        static::saving(function (LigneCommande $l) {
            $l->total = (float) ($l->quantite ?? 0) * ($l->prix_unitaire ?? 0);
        });
    }
}
