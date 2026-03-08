<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Commande extends Model
{
    protected $fillable = ['date_commande','statut','user_id'];

    public function lignes(): HasMany {
        return $this->hasMany(LigneCommande::class);
    }

    public function user(): BelongsTo {
        return $this->belongsTo(User::class);
    }

    // خاصية total (محسوبة من lignes)
    public function getTotalAttribute(): float {
        return (float) $this->lignes->sum('total');
    }
}
