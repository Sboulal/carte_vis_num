<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('contacts_networking', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('carte_visite_id');
            $table->string('nom_complet');
            $table->string('email')->nullable();
            $table->string('telephone')->nullable();
            $table->string('entreprise')->nullable();
            $table->string('fonction')->nullable();
            $table->text('notes')->nullable();
            $table->boolean('consentement_collecte')->default(false);
            $table->timestamp('date_consentement')->nullable();
            $table->timestamp('rappel_le')->nullable();
            $table->timestamps();

            $table->foreign('carte_visite_id')->references('id')->on('cartes_visite')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contacts_networking');
    }
};