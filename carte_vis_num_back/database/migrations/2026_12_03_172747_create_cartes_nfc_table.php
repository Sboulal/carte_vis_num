<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('cartes_nfc', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('uid_puce')->unique();
            $table->string('type_puce')->nullable(); // NTAG213, NTAG215...
            $table->string('matiere')->nullable(); // PVC, metal, bois
            $table->uuid('carte_visite_id')->nullable();
            $table->uuid('entreprise_id')->nullable();
            $table->enum('statut', ['disponible', 'active', 'desactivee', 'perdue'])->default('disponible');
            $table->timestamp('activee_le')->nullable();
            $table->timestamp('desactivee_le')->nullable();
            $table->timestamps();

            $table->foreign('carte_visite_id')->references('id')->on('cartes_visite')->nullOnDelete();
            $table->foreign('entreprise_id')->references('id')->on('entreprises')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cartes_nfc');
    }
};