<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CarteVisite;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CarteVisiteController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $cartes = CarteVisite::with(['entreprise', 'documents', 'cartesNfc'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json(['data' => $cartes]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'entreprise_id'   => ['nullable', 'uuid', 'exists:entreprises,id'],
            'nom'             => ['required', 'string', 'max:120'],
            'prenom'          => ['required', 'string', 'max:120'],
            'fonction'        => ['nullable', 'string', 'max:150'],
            'telephone'       => ['nullable', 'string', 'max:40'],
            'email_public'    => ['nullable', 'email', 'max:180'],
            'whatsapp'        => ['nullable', 'string', 'max:40'],
            'linkedin'        => ['nullable', 'string', 'max:255'],
            'reseaux_sociaux' => ['nullable', 'array'],
            'site_web'        => ['nullable', 'string', 'max:255'],
            'presentation'    => ['nullable', 'string'],
            'produits_services' => ['nullable', 'string'],
            'adresse'         => ['nullable', 'string'],
            'langue'          => ['nullable', 'in:fr,en,ar'],
        ]);

        $baseSlug = Str::slug(($validated['prenom'] ?? '') . '-' . ($validated['nom'] ?? 'carte'));
        $slug = ($baseSlug ?: 'carte') . '-' . Str::lower(Str::random(6));

        $carte = CarteVisite::create([
            ...$validated,
            'user_id'  => $request->user()->id,
            'slug'     => $slug,
            'qr_token' => (string) Str::uuid(),
            'langue'   => $validated['langue'] ?? 'fr',
            'active'   => true,
        ]);

        return response()->json([
            'message' => 'Carte de visite créée.',
            'data'    => $carte->load('entreprise'),
        ], 201);
    }

    public function update(Request $request, CarteVisite $carte): JsonResponse
    {
        abort_if($carte->user_id !== $request->user()->id, 403, 'Accès interdit.');

        $validated = $request->validate([
            'entreprise_id'     => ['nullable', 'uuid', 'exists:entreprises,id'],
            'nom'               => ['sometimes', 'required', 'string', 'max:120'],
            'prenom'            => ['sometimes', 'required', 'string', 'max:120'],
            'fonction'          => ['nullable', 'string', 'max:150'],
            'telephone'         => ['nullable', 'string', 'max:40'],
            'email_public'      => ['nullable', 'email', 'max:180'],
            'whatsapp'          => ['nullable', 'string', 'max:40'],
            'linkedin'          => ['nullable', 'string', 'max:255'],
            'reseaux_sociaux'   => ['nullable', 'array'],
            'site_web'          => ['nullable', 'string', 'max:255'],
            'presentation'      => ['nullable', 'string'],
            'produits_services' => ['nullable', 'string'],
            'adresse'           => ['nullable', 'string'],
            'langue'            => ['nullable', 'in:fr,en,ar'],
            'active'            => ['nullable', 'boolean'],
        ]);

        // slug et qr_token ne sont pas modifiés lors des mises à jour
        $carte->update($validated);

        return response()->json([
            'message' => 'Carte mise à jour.',
            'data'    => $carte->fresh(['entreprise', 'documents', 'cartesNfc']),
        ]);
    }

    public function toggle(Request $request, CarteVisite $carte): JsonResponse
    {
        abort_if($carte->user_id !== $request->user()->id, 403, 'Accès interdit.');

        $carte->update(['active' => ! $carte->active]);

        return response()->json([
            'message' => $carte->active ? 'Carte activée.' : 'Carte désactivée.',
            'data'    => $carte,
        ]);
    }
}