<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PermohonanController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - MahaLab PASS & Izin Akses UNS Madiun
|--------------------------------------------------------------------------
*/

// Health check endpoint
Route::get('/health', function () {
    return response()->json([
        'status'    => 'ok',
        'app'       => config('app.name'),
        'database'  => config('database.connections.mysql.database'),
        'timestamp' => now()->toIso8601String(),
    ]);
});

// Autentikasi
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/google', [AuthController::class, 'googleLogin']);
});

// Manajemen Pengguna & Sinkronisasi SSO Master Data
Route::prefix('users')->group(function () {
    Route::get('/', [UserController::class, 'index']);
    Route::post('/update-role', [UserController::class, 'updateRole']);
    Route::post('/reset-password', [UserController::class, 'resetPassword']);
    Route::post('/sync-sso', [UserController::class, 'syncSso']);
});

// Master Data Fasilitas & Regulasi dari MySQL
Route::get('/ruangan', [PermohonanController::class, 'ruangan']);
Route::get('/regulasi', [PermohonanController::class, 'regulasi']);
Route::get('/verifikator', [PermohonanController::class, 'verifikator']);
Route::get('/permohonan', [PermohonanController::class, 'index']);
Route::post('/permohonan', [PermohonanController::class, 'store']);

// Pengaturan Portal & WhatsApp Gateway dari MySQL
Route::get('/pengaturan', [PermohonanController::class, 'pengaturan']);
Route::post('/pengaturan', [PermohonanController::class, 'updatePengaturan']);

// Riwayat Log Notifikasi WhatsApp
Route::get('/wa-log', [PermohonanController::class, 'getWaLogs']);
Route::post('/wa-log', [PermohonanController::class, 'storeWaLog']);

