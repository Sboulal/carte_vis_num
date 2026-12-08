<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Utilisateur individuel
        $userId = DB::table('users')->insertGetId([
            'name' => 'Youssef Benali',
            'email' => 'youssef@spherecard.ma',
            'password' => Hash::make('password123'),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // 2. Carte numérique (si la table `cartes` existe)
        $carteId = null;
        if (Schema::hasTable('cartes')) {
            $carteId = DB::table('cartes')->insertGetId([
                'user_id' => $userId,
                'slug' => 'youssef-benali',
                'prenom' => 'Youssef',
                'nom' => 'Benali',
                'fonction' => 'Consultant Produit & Digital',
                'entreprise_nom' => 'SphèreCard Studio',
                'entreprise_activite' => 'Solutions NFC & Cartes Numériques',
                'telephone' => '+212 6 00 00 00 00',
                'email' => 'youssef@spherecard.ma',
                'whatsapp' => 'https://wa.me/212600000000',
                'linkedin' => 'https://linkedin.com/in/youssef-benali',
                'site_web' => 'https://spherecard.ma',
                'adresse' => 'Casablanca, Maroc',
                'presentation' => 'Carte de visite numérique mise à jour instantanément sans changer votre QR Code ni votre carte NFC.',
                'nfc_active' => true,
                'visits_count' => 128,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // 3. Cartes physiques NFC (si la table `nfc_cards` existe)
        if (Schema::hasTable('nfc_cards')) {
            DB::table('nfc_cards')->insert([
                [
                    'user_id' => $userId,
                    'carte_id' => $carteId,
                    'carte_slug' => 'youssef-benali',
                    'uid' => '04:A2:19:B8:4C:80',
                    'material' => 'PVC',
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'user_id' => $userId,
                    'carte_id' => $carteId,
                    'carte_slug' => 'youssef-benali',
                    'uid' => '04:88:3F:12:9A:21',
                    'material' => 'Métal',
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'user_id' => $userId,
                    'carte_id' => null,
                    'carte_slug' => null,
                    'uid' => '04:51:C0:77:1E:09',
                    'material' => 'Bois',
                    'is_active' => false,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ]);
        }

        // 4. Contacts Networking & relances (si la table `contacts` existe)
        if (Schema::hasTable('contacts')) {
            DB::table('contacts')->insert([
                [
                    'user_id' => $userId,
                    'carte_id' => $carteId,
                    'name' => 'Salma El Idrissi',
                    'email' => 'salma.elidrissi@atlas-tech.ma',
                    'phone' => '+212 6 11 22 33 44',
                    'company' => 'Atlas Tech',
                    'note' => 'Rencontrée au salon digital — intéressée par un pack équipe NFC.',
                    'reminder_at' => now()->addDays(3)->toDateString(),
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'user_id' => $userId,
                    'carte_id' => $carteId,
                    'name' => 'Mehdi Alaoui',
                    'email' => 'm.alaoui@casacapital.ma',
                    'phone' => '+212 6 55 44 33 22',
                    'company' => 'Casa Capital',
                    'note' => 'Envoyer la brochure PDF et planifier un appel.',
                    'reminder_at' => now()->addDays(7)->toDateString(),
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ]);
        }

        // 5. Formules d'abonnement (si la table `subscriptions` / `plans` existe)
        if (Schema::hasTable('subscriptions')) {
            DB::table('subscriptions')->insert([
                [
                    'name' => 'Starter',
                    'price' => '99 MAD / mois',
                    'description' => 'Carte numérique personnalisable, QR Code dynamique et export VCF.',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'name' => 'Pro Networking',
                    'price' => '199 MAD / mois',
                    'description' => 'Brochures PDF illimitées, gestion NFC avancée, rappels et export CSV.',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ]);
        }

        // 6. Commandes de cartes NFC (si la table `orders` existe)
        if (Schema::hasTable('orders')) {
            DB::table('orders')->insert([
                [
                    'user_id' => $userId,
                    'material' => 'Métal',
                    'quantity' => 2,
                    'status' => 'Livrée',
                    'created_at' => now()->subDays(5),
                    'updated_at' => now()->subDays(2),
                ],
                [
                    'user_id' => $userId,
                    'material' => 'PVC',
                    'quantity' => 5,
                    'status' => 'En cours',
                    'created_at' => now()->subDay(),
                    'updated_at' => now(),
                ],
            ]);
        }
    }
}