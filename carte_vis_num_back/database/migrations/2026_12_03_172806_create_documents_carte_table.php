<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('documents_carte', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('carte_visite_id');
            $table->string('titre');
            $table->string('fichier_path');
            $table->string('type_mime')->nullable();
            $table->unsignedBigInteger('taille_octets')->default(0);
            $table->unsignedInteger('ordre')->default(0);
            $table->timestamps();

            $table->foreign('carte_visite_id')->references('id')->on('cartes_visite')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('documents_carte');
    }
};