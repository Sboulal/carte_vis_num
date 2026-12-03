<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Abonnement;
use App\Models\Commande;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AbonnementCommandeController extends Controller
{
    public function abonnementsIndex(Request $request): JsonResponse
    {
        $abonnements = Abonnement::with('entreprise')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json(['data' => $abonnements]);
    }

    public function subscribe(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'entreprise_id' => ['nullable', 'uuid', 'exists:entreprises,id'],
            'formule'       => ['required', 'in:starter,pro,entreprise'],
            'montant'       => ['required', 'numeric', 'min:0'],
            'devise'        => ['nullable', 'string', 'max:10'],
            'duree_mois'    => ['nullable', 'integer', 'min:1', 'max:36'],
        ]);

        $duree = $validated['duree_mois'] ?? 1;
        $dateDebut = now()->toDateString();
        $dateFin = now()->addMonths($duree)->toDateString();

        $abonnement = Abonnement::create([
            'user_id'       => $request->user()->id,
            'entreprise_id' => $validated['entreprise_id'] ?? null,
            'formule'       => $validated['formule'],
            'montant'       => $validated['montant'],
            'devise'        => strtoupper($validated['devise'] ?? 'MAD'),
            'statut'        => 'actif',
            'date_debut'    => $dateDebut,
            'date_fin'      => $dateFin,
        ]);

        return response()->json([
            'message' => 'Abonnement activé.',
            'data'    => $abonnement,
        ], 201);
    }

    public function commandesIndex(Request $request): JsonResponse
    {
        $commandes = Commande::with('entreprise')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json(['data' => $commandes]);
    }

    public function createCommande(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'entreprise_id' => ['nullable', 'uuid', 'exists:entreprises,id'],
            'quantite_nfc'  => ['required', 'integer', 'min:1'],
            'montant_total' => ['required', 'numeric', 'min:0'],
            'reclamation'   => ['nullable', 'string'],
        ]);

        $commande = Commande::create([
            'reference'          => 'CMD-' . strtoupper(Str::random(8)),
            'user_id'            => $request->user()->id,
            'entreprise_id'      => $validated['entreprise_id'] ?? null,
            'quantite_nfc'       => $validated['quantite_nfc'],
            'montant_total'      => $validated['montant_total'],
            'statut_commande'    => 'brouillon',
            'reclamation'        => $validated['reclamation'] ?? null,
        ]);

        return response()->json([
            'message' => 'Commande créée.',
            'data'    => $commande,
        ], 201);
    }
}