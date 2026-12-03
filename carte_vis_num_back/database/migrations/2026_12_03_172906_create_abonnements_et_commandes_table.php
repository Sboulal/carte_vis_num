<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('abonnements', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->unsignedBigInteger('user_id')->nullable();
            $table->uuid('entreprise_id')->nullable();
            $table->string('formule'); // starter, pro, entreprise
            $table->decimal('montant', 12, 2)->default(0);
            $table->string('devise', 10)->default('MAD');
            $table->enum('statut', ['actif', 'expire', 'annule', 'en_attente'])->default('en_attente');
            $table->date('date_debut')->nullable();
            $table->date('date_fin')->nullable();
            $table->timestamps();

            $table->foreign('user_id')->references('id')->on('users')->nullOnDelete();
            $table->foreign('entreprise_id')->references('id')->on('entreprises')->nullOnDelete();
        });

        Schema::create('commandes', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('reference')->unique();
            $table->unsignedBigInteger('user_id')->nullable();
            $table->uuid('entreprise_id')->nullable();
            $table->unsignedInteger('quantite_nfc')->default(1);
            $table->decimal('montant_total', 12, 2)->default(0);
            $table->enum('statut_commande', ['brouillon', 'payee', 'en_production', 'livree', 'annulee'])->default('brouillon');
            $table->string('reference_paiement')->nullable();
            $table->text('reclamation')->nullable();
            $table->timestamps();

            $table->foreign('user_id')->references('id')->on('users')->nullOnDelete();
            $table->foreign('entreprise_id')->references('id')->on('entreprises')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('commandes');
        Schema::dropIfExists('abonnements');
    }
};