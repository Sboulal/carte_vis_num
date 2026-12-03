<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Entreprise;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class EntrepriseController extends Controller
{
    public function index(): JsonResponse
    {
        $entreprises = Entreprise::withCount(['cartesVisite', 'cartesNfc'])
            ->latest()
            ->get();

        return response()->json(['data' => $entreprises]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nom'          => ['required', 'string', 'max:180'],
            'activite'     => ['nullable', 'string', 'max:180'],
            'logo_path'    => ['nullable', 'string', 'max:255'],
            'site_web'     => ['nullable', 'string', 'max:255'],
            'telephone'    => ['nullable', 'string', 'max:40'],
            'email'        => ['nullable', 'email', 'max:180'],
            'adresse'      => ['nullable', 'string'],
            'presentation' => ['nullable', 'string'],
        ]);

        $slug = Str::slug($validated['nom']) . '-' . Str::lower(Str::random(5));

        $entreprise = Entreprise::create([
            ...$validated,
            'slug'  => $slug,
            'actif' => true,
        ]);

        return response()->json([
            'message' => 'Entreprise créée avec succès.',
            'data'    => $entreprise,
        ], 201);
    }

    public function show(Entreprise $entreprise): JsonResponse
    {
        return response()->json([
            'data' => $entreprise->load(['cartesVisite', 'cartesNfc']),
        ]);
    }

    public function update(Request $request, Entreprise $entreprise): JsonResponse
    {
        $validated = $request->validate([
            'nom'          => ['sometimes', 'required', 'string', 'max:180'],
            'activite'     => ['nullable', 'string', 'max:180'],
            'logo_path'    => ['nullable', 'string', 'max:255'],
            'site_web'     => ['nullable', 'string', 'max:255'],
            'telephone'    => ['nullable', 'string', 'max:40'],
            'email'        => ['nullable', 'email', 'max:180'],
            'adresse'      => ['nullable', 'string'],
            'presentation' => ['nullable', 'string'],
            'actif'        => ['nullable', 'boolean'],
        ]);

        $entreprise->update($validated);

        return response()->json([
            'message' => 'Entreprise mise à jour.',
            'data'    => $entreprise->fresh(),
        ]);
    }
}