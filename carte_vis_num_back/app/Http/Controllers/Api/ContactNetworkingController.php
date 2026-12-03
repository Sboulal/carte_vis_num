<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactNetworking;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ContactNetworkingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $userId = $request->user()->id;

        $contacts = ContactNetworking::with('carteVisite')
            ->whereHas('carteVisite', fn ($q) => $q->where('user_id', $userId))
            ->latest()
            ->get();

        return response()->json(['data' => $contacts]);
    }

    public function update(Request $request, ContactNetworking $contact): JsonResponse
    {
        abort_if($contact->carteVisite?->user_id !== $request->user()->id, 403, 'Accès interdit.');

        $validated = $request->validate([
            'notes'     => ['nullable', 'string'],
            'rappel_le' => ['nullable', 'date'],
        ]);

        $contact->update($validated);

        return response()->json([
            'message' => 'Contact mis à jour.',
            'data'    => $contact->fresh('carteVisite'),
        ]);
    }

    public function destroy(Request $request, ContactNetworking $contact): JsonResponse
    {
        abort_if($contact->carteVisite?->user_id !== $request->user()->id, 403, 'Accès interdit.');

        $contact->delete();

        return response()->json(['message' => 'Contact supprimé.']);
    }

    public function exportCsv(Request $request): StreamedResponse
    {
        $userId = $request->user()->id;

        $contacts = ContactNetworking::with('carteVisite')
            ->whereHas('carteVisite', fn ($q) => $q->where('user_id', $userId))
            ->latest()
            ->get();

        return response()->streamDownload(function () use ($contacts) {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, [
                'id',
                'nom_complet',
                'email',
                'telephone',
                'entreprise',
                'fonction',
                'notes',
                'rappel_le',
                'date_consentement',
            ]);

            foreach ($contacts as $c) {
                fputcsv($handle, [
                    $c->id,
                    $c->nom_complet,
                    $c->email,
                    $c->telephone,
                    $c->entreprise,
                    $c->fonction,
                    $c->notes,
                    optional($c->rappel_le)->toDateTimeString(),
                    optional($c->date_consentement)->toDateTimeString(),
                ]);
            }

            fclose($handle);
        }, 'contacts-networking.csv', [
            'Content-Type' => 'text/csv; charset=utf-8',
        ]);
    }
}