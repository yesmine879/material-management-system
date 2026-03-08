<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('ligne_commandes', function (Blueprint $table) {
            $table->id();
            $table->integer('quantite');
            $table->decimal('prix_unitaire', 10, 2); // prix de l’article au moment de la commande
            $table->decimal('total', 12, 2); // quantite * prix_unitaire
            $table->timestamps();

            // Foreign keys
            $table->unsignedBigInteger('commande_id');
            $table->unsignedBigInteger('article_id');

            $table->foreign('commande_id')
                  ->references('id')
                  ->on('commandes')
                  ->onDelete('cascade');

            $table->foreign('article_id')
                  ->references('id')
                  ->on('articles')
                  ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ligne_commandes');
    }
};
