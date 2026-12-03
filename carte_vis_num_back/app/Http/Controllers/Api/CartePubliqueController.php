<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CarteNfc;
use App\Models\CarteVisite;
use App\Models\ContactNetworking;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CartePubliqueController extends Controller
{
    public function showBySlug(string $slug): JsonResponse
    {
        $carte = CarteVisite::with(['entreprise', 'documents'])
            ->where('slug', $slug)
            ->where('active', true)
            ->firstOrFail();

        $carte->increment('vues_count');

        return response()->json(['data' => $carte]);
    }

    public function showByNfc(string $uid): JsonResponse
    {
        $nfc = CarteNfc::with(['carteVisite.entreprise', 'carteVisite.documents'])
            ->where('uid_puce', $uid)
            ->where('statut', 'active')
            ->firstOrFail();

        $carte = $nfc->carteVisite;
        abort_if(! $carte || ! $carte->active, 404, 'Carte indisponible.');

        $carte->increment('vues_count');

        return response()->json([
            'nfc'  => [
                'uid_puce'  => $nfc->uid_puce,
                'type_puce' => $nfc->type_puce,
                'statut'    => $nfc->statut,
            ],
            'data' => $carte,
        ]);
    }

    public function downloadVcf(string $slug): Response
    {
        $carte = CarteVisite::with('entreprise')
            ->where('slug', $slug)
            ->where('active', true)
            ->firstOrFail();

        $fullName = trim(($carte->prenom ?? '') . ' ' . ($carte->nom ?? ''));
        $org = $carte->entreprise?->nom ?? '';
        $title = $carte->fonction ?? '';
        $tel = $carte->telephone ?? '';
        $email = $carte->email_public ?? '';
        $url = $carte->site_web ?? '';
        $adr = str_replace(["\r", "\n"], ' ', $carte->adresse ?? '');

        $lines = [
            'BEGIN:VCARD',
            'VERSION:3.0',
            "N:{$carte->nom};{$carte->prenom};;;",
            "FN:{$fullName}",
            $org !== '' ? "ORG:{$org}" : null,
            $title !== '' ? "TITLE:{$title}" : null,
            $tel !== '' ? "TEL;TYPE=CELL,VOICE:{$tel}" : null,
            $email !== '' ? "EMAIL;TYPE=INTERNET:{$email}" : null,
            $url !== '' ? "URL:{$url}" : null,
            $adr !== '' ? "ADR;TYPE=WORK:;;{$adr};;;;" : null,
            'END:VCARD',
        ];

        $vcard = implode("\r\n", array_filter($lines)) . "\r\n";
        $filename = ($carte->slug ?: 'contact') . '.vcf';

        return response($vcard, 200, [
            'Content-Type'        => 'text/vcard; charset=utf-8',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
        ]);
    }

    public function storeContact(Request $request, string $slug): JsonResponse
    {
        $carte = CarteVisite::where('slug', $slug)
            ->where('active', true)
            ->firstOrFail();

        $validated = $request->validate([
            'nom_complet'          => ['required', 'string', 'max:180'],
            'email'                => ['nullable', 'email', 'max:180'],
            'telephone'            => ['nullable', 'string', 'max:40'],
            'entreprise'           => ['nullable', 'string', 'max:180'],
            'fonction'             => ['nullable', 'string', 'max:150'],
            'notes'                => ['nullable', 'string'],
            'consentement_collecte'=> ['required', 'accepted'],
            'rappel_le'            => ['nullable', 'date'],
        ]);

        $contact = ContactNetworking::create([
            'carte_visite_id'       => $carte->id,
            'nom_complet'           => $validated['nom_complet'],
            'email'                 => $validated['email'] ?? null,
            'telephone'             => $validated['telephone'] ?? null,
            'entreprise'            => $validated['entreprise'] ?? null,
            'fonction'              => $validated['fonction'] ?? null,
            'notes'                 => $validated['notes'] ?? null,
            'consentement_collecte' => true,
            'date_consentement'     => now(),
            'rappel_le'             => $validated['rappel_le'] ?? null,
        ]);

        return response()->json([
            'message' => 'Coordonnées enregistrées avec succès.',
            'data'    => $contact,
        ], 201);
    }
}