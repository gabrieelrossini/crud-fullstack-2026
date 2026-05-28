<?php
use App\Http\Controllers\PaisController;
use App\Http\Controllers\UniversidadeController;
use Illuminate\Support\Facades\Route;

Route::get('/paises', [PaisController::class, 'index']);
Route::post('/paises', [PaisController::class, 'store']);
Route::get('/paises/{id}', [PaisController::class, 'show']);
Route::put('/paises/{id}', [PaisController::class, 'update']);
Route::delete('/paises/{id}', [PaisController::class, 'destroy']);

Route::get('/universidades', [UniversidadeController::class, 'index']);
Route::post('/universidades', [UniversidadeController::class, 'store']);
Route::get('/universidades/{id}', [UniversidadeController::class, 'show']);
Route::put('/universidades/{id}', [UniversidadeController::class, 'update']);
Route::delete('/universidades/{id}', [UniversidadeController::class, 'destroy']);
