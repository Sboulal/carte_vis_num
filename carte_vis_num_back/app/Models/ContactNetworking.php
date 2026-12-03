<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ContactNetworking extends Model
{
    use HasUuids;

    protected $table = 'contacts_networking';

    protected $fillable = [
        'carte_visite_id',
        'nom_complet',
        'email',
        'telephone',
        'entreprise',
        'fonction',
        'notes',
        'consentement_collecte',
        'date_consentement',
        'rappel_le',
    ];

    protected $casts = [
        'consentement_collecte' => 'boolean',
        'date_consentement' => 'datetime',
        'rappel_le' => 'datetime',
    ];

    public function carteVisite(): BelongsTo
    {
        return $this->belongsTo(CarteVisite::class);
    }
}