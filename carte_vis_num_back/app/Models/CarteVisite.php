<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CarteVisite extends Model
{
    use HasUuids;

    protected $table = 'cartes_visite';

    protected $fillable = [
        'user_id',
        'entreprise_id',
        'slug',
        'qr_token',
        'nom',
        'prenom',
        'fonction',
        'photo_path',
        'telephone',
        'email_public',
        'whatsapp',
        'linkedin',
        'reseaux_sociaux',
        'site_web',
        'presentation',
        'produits_services',
        'adresse',
        'langue',
        'active',
        'vues_count',
    ];

    protected $casts = [
        'reseaux_sociaux' => 'array',
        'active' => 'boolean',
        'vues_count' => 'integer',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function entreprise(): BelongsTo
    {
        return $this->belongsTo(Entreprise::class);
    }

    public function cartesNfc(): HasMany
    {
        return $this->hasMany(CarteNfc::class);
    }

    public function documents(): HasMany
    {
        return $this->hasMany(DocumentCarte::class)->orderBy('ordre');
    }

    public function contactsNetworking(): HasMany
    {
        return $this->hasMany(ContactNetworking::class);
    }
}