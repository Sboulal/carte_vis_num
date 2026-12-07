<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Compte Utilisateur individuel (test principal /dashboard)
        $user = User::updateOrCreate(
            ['email' => 'user@spherecard.ma'],
            [
                'name'     => 'Salma Utilisateur',
                'password' => Hash::make('Password123!'),
            ]
        );

        // 2. Compte Espace Entreprise
        $entrepriseUser = User::updateOrCreate(
            ['email' => 'entreprise@spherecard.ma'],
            [
                'name'     => 'Sphere Bleue Entreprise',
                'password' => Hash::make('Password123!'),
            ]
        );

        // 3. Compte Administration générale
        $admin = User::updateOrCreate(
            ['email' => 'admin@spherecard.ma'],
            [
                'name'     => 'Admin SphèreCard',
                'password' => Hash::make('Admin123!'),
            ]
        );

        // ملاحظة: إذا كان جدول users فيه عمود role أو espace، تقدر تزيدو هنا مثلاً:
        // 'role' => 'user' / 'entreprise' / 'admin'
        unset($user, $entrepriseUser, $admin);
    }
}