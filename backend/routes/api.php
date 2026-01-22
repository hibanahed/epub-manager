<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BookController;

Route::get('/books', [BookController::class, 'index']);
Route::post('/books', [BookController::class, 'store']);
Route::delete('/books/{id}', [BookController::class, 'destroy']);
Route::get('/books/{id}/download', [BookController::class, 'download']);
Route::put('/books/{id}', [BookController::class, 'update']);
Route::post('/books/{id}/update', [BookController::class, 'update']);
