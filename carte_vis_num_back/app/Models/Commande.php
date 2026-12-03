<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Commande extends Model
{
    use HasUuids;

    protected $fillable = [
        'reference',
        'user_id',
        'entreprise_id',
        'quantite_nfc',
        'montant_total',
        'statut_commande',
        'reference_paiement',
        'reclamation',
    ];

    protected $casts = [
        'quantite_nfc' => 'integer',
        'montant_total' => 'decimal:2',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function entreprise(): BelongsTo
    {
        return $this->belongsTo(Entreprise::class);
    }
}