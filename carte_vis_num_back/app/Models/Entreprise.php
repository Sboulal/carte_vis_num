<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Entreprise extends Model
{
    use HasUuids;

    protected $fillable = [
        'nom',
        'slug',
        'activite',
        'logo_path',
        'site_web',
        'telephone',
        'email',
        'adresse',
        'presentation',
        'actif',
    ];

    protected $casts = [
        'actif' => 'boolean',
    ];

    public function cartesVisite(): HasMany
    {
        return $this->hasMany(CarteVisite::class);
    }

    public function cartesNfc(): HasMany
    {
        return $this->hasMany(CarteNfc::class);
    }
}