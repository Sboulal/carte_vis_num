<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CarteNfc extends Model
{
    use HasUuids;

    protected $table = 'cartes_nfc';

    protected $fillable = [
        'uid_puce',
        'type_puce',
        'matiere',
        'carte_visite_id',
        'entreprise_id',
        'statut',
        'activee_le',
        'desactivee_le',
    ];

    protected $casts = [
        'activee_le' => 'datetime',
        'desactivee_le' => 'datetime',
    ];

    public function carteVisite(): BelongsTo
    {
        return $this->belongsTo(CarteVisite::class);
    }

    public function entreprise(): BelongsTo
    {
        return $this->belongsTo(Entreprise::class);
    }
}