<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Fournisseur extends Model
{
    use HasFactory;

    // اسم الجدول (اختياري، Laravel يفترض fournisseurs تلقائياً)
    protected $table = 'fournisseurs';

    // الأعمدة القابلة للـ mass assignment
    protected $fillable = [
        'nom',
        'telephone',
        'adresse',
        'email',
    ];

    // علاقة مع Article (مورّد واحد عندو برشة Articles)
    public function articles()
    {
        return $this->hasMany(Article::class, 'fournisseur_id');
    }
}
