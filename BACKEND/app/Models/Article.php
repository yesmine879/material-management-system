<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    /**
     * 📌 اسم الجدول (اختياري إذا كان Laravel يفهمه من الاسم)
     */
    protected $table = 'articles';

    /**
     * 📌 الأعمدة المسموح بها للـ mass assignment
     */
    protected $fillable = [
        'nom',
        'description',
        'quantite_stock',
        'prix',
        'categorie_id',
        'fournisseur_id',
    ];

    /**
     * 📌 Laravel gère automatiquement created_at & updated_at
     */
    public $timestamps = true;

    /**
     * 📌 العلاقة مع الفئة (Categorie)
     */
    public function categorie()
    {
        return $this->belongsTo(Categorie::class, 'categorie_id');
    }

    /**
     * 📌 العلاقة مع المورد (Fournisseur)
     */
    public function fournisseur()
    {
        return $this->belongsTo(Fournisseur::class, 'fournisseur_id');
    }

    /**
     * 📌 العلاقة مع جدول ligne_commandes
     */
    public function ligneCommandes()
    {
        return $this->hasMany(LigneCommande::class, 'article_id');
    }
}
