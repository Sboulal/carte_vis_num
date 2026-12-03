<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CarteNfc;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CarteNfcController extends Controller
{
    public function index(): JsonResponse
    {
        $cartesNfc = CarteNfc::with(['carteVisite', 'entreprise'])
            ->latest()
            ->get();

        return response()->json(['data' => $cartesNfc]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'uid_puce'        => ['required', 'string', 'max:120', 'unique:cartes_nfc,uid_puce'],
            'type_puce'       => ['nullable', 'string', 'max:60'],
            'matiere'         => ['nullable', 'string', 'max:60'],
            'carte_visite_id' => ['nullable', 'uuid', 'exists:cartes_visite,id'],
            'entreprise_id'   => ['nullable', 'uuid', 'exists:entreprises,id'],
        ]);

        $hasCarte = ! empty($validated['carte_visite_id']);

        $carteNfc = CarteNfc::create([
            ...$validated,
            'statut'     => $hasCarte ? 'active' : 'disponible',
            'activee_le' => $hasCarte ? now() : null,
        ]);

        return response()->json([
            'message' => 'Carte NFC enregistrée.',
            'data'    => $carteNfc->load(['carteVisite', 'entreprise']),
        ], 201);
    }

    public function assign(Request $request, CarteNfc $carteNfc): JsonResponse
    {
        $validated = $request->validate([
            'carte_visite_id' => ['required', 'uuid', 'exists:cartes_visite,id'],
            'entreprise_id'   => ['nullable', 'uuid', 'exists:entreprises,id'],
        ]);

        $carteNfc->update([
            'carte_visite_id' => $validated['carte_visite_id'],
            'entreprise_id'   => $validated['entreprise_id'] ?? $carteNfc->entreprise_id,
            'statut'          => 'active',
            'activee_le'      => now(),
            'desactivee_le'   => null,
        ]);

        return response()->json([
            'message' => 'Carte NFC associée à la carte numérique.',
            'data'    => $carteNfc->fresh(['carteVisite', 'entreprise']),
        ]);
    }

    public function disable(Request $request, CarteNfc $carteNfc): JsonResponse
    {
        $validated = $request->validate([
            'statut' => ['nullable', 'in:desactivee,perdue'],
        ]);

        $carteNfc->update([
            'statut'        => $validated['statut'] ?? 'desactivee',
            'desactivee_le' => now(),
        ]);

        return response()->json([
            'message' => 'Carte NFC désactivée à distance.',
            'data'    => $carteNfc->fresh(['carteVisite', 'entreprise']),
        ]);
    }
}