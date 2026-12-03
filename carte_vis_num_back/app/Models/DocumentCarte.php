<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DocumentCarte extends Model
{
    use HasUuids;

    protected $table = 'documents_carte';

    protected $fillable = [
        'carte_visite_id',
        'titre',
        'fichier_path',
        'type_mime',
        'taille_octets',
        'ordre',
    ];

    public function carteVisite(): BelongsTo
    {
        return $this->belongsTo(CarteVisite::class);
    }
}