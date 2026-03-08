<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('articles', function (Blueprint $table) {
            $table->id(); // id AUTO_INCREMENT
            $table->string('nom');
            $table->text('description')->nullable();
            $table->integer('quantite_stock')->default(0);
            $table->decimal('prix', 10, 2); // 10 digits, 2 decimals

            // timestamps (created_at & updated_at automatiquement gérés par Laravel)
            $table->timestamps();

            // Foreign keys
            $table->unsignedBigInteger('categorie_id');
            $table->unsignedBigInteger('fournisseur_id');

            $table->foreign('categorie_id')
                  ->references('id')
                  ->on('categories')
                  ->onDelete('cascade');

            $table->foreign('fournisseur_id')
                  ->references('id')
                  ->on('fournisseurs')
                  ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};
