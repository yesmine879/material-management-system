<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Categorie extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom',
        'description',
    ];
    public $timestamps = false; // <-- عطّل حقول الوقت مؤقّتًا

    public function articles()
    {
        return $this->hasMany(Article::class);
    }
}
