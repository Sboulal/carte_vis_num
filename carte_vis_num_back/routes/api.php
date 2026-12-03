<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CartePubliqueController;
use App\Http\Controllers\Api\CarteVisiteController;
use App\Http\Controllers\Api\CarteNfcController;
use App\Http\Controllers\Api\EntrepriseController;
use App\Http\Controllers\Api\ContactNetworkingController;
use App\Http\Controllers\Api\AbonnementCommandeController;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Consultation publique (QR Code, NFC, VCF, Collecte contact)
Route::get('/public/cartes/{slug}', [CartePubliqueController::class, 'showBySlug']);
Route::get('/public/nfc/{uid}', [CartePubliqueController::class, 'showByNfc']);
Route::get('/public/cartes/{slug}/vcf', [CartePubliqueController::class, 'downloadVcf']);
Route::post('/public/cartes/{slug}/contacts', [CartePubliqueController::class, 'storeContact']);

// Routes protégées
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', fn (Request $request) => $request->user());
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/cartes', [CarteVisiteController::class, 'index']);
    Route::post('/cartes', [CarteVisiteController::class, 'store']);
    Route::put('/cartes/{carte}', [CarteVisiteController::class, 'update']);
    Route::patch('/cartes/{carte}/toggle', [CarteVisiteController::class, 'toggle']);
    Route::apiResource('entreprises', EntrepriseController::class);

Route::get('/cartes-nfc', [CarteNfcController::class, 'index']);
Route::post('/cartes-nfc', [CarteNfcController::class, 'store']);
Route::patch('/cartes-nfc/{carteNfc}/assign', [CarteNfcController::class, 'assign']);
Route::patch('/cartes-nfc/{carteNfc}/disable', [CarteNfcController::class, 'disable']);

Route::get('/contacts-networking', [ContactNetworkingController::class, 'index']);
Route::get('/contacts-networking/export', [ContactNetworkingController::class, 'exportCsv']);
Route::patch('/contacts-networking/{contact}', [ContactNetworkingController::class, 'update']);
Route::delete('/contacts-networking/{contact}', [ContactNetworkingController::class, 'destroy']);

Route::get('/abonnements', [AbonnementCommandeController::class, 'abonnementsIndex']);
Route::post('/abonnements', [AbonnementCommandeController::class, 'subscribe']);
Route::get('/commandes', [AbonnementCommandeController::class, 'commandesIndex']);
Route::post('/commandes', [AbonnementCommandeController::class, 'createCommande']);
});