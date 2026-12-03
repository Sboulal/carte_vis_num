<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('cartes_visite', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->unsignedBigInteger('user_id');
            $table->uuid('entreprise_id')->nullable();
            $table->string('slug')->unique();
            $table->string('qr_token')->unique();
            $table->string('nom');
            $table->string('prenom');
            $table->string('fonction')->nullable();
            $table->string('photo_path')->nullable();
            $table->string('telephone')->nullable();
            $table->string('email_public')->nullable();
            $table->string('whatsapp')->nullable();
            $table->string('linkedin')->nullable();
            $table->json('reseaux_sociaux')->nullable();
            $table->string('site_web')->nullable();
            $table->text('presentation')->nullable();
            $table->text('produits_services')->nullable();
            $table->text('adresse')->nullable();
            $table->enum('langue', ['fr', 'en', 'ar'])->default('fr');
            $table->boolean('active')->default(true);
            $table->unsignedBigInteger('vues_count')->default(0);
            $table->timestamps();

            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
            $table->foreign('entreprise_id')->references('id')->on('entreprises')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cartes_visite');
    }
};