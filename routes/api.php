<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\ProcessDefinitionController;
use App\Http\Controllers\ProcessInstanceController;
use App\Http\Controllers\ProcessLogsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('/auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});

Route::middleware('auth:sanctum')->prefix('/process_definition')->group(function () {
    Route::get('/', [ProcessDefinitionController::class, 'index']);

    Route::post('/', [ProcessDefinitionController::class, 'save']);

    Route::put('/{id}', [ProcessDefinitionController::class, 'update']);

    Route::delete('/{id}', [ProcessDefinitionController::class, 'delete']);
});

Route::middleware('auth:sanctum')->prefix('/process_instances')->group(function () {
    Route::post('/', [ProcessInstanceController::class, 'store']);
    Route::get('/', [ProcessInstanceController::class, 'list']);
    Route::patch('/{id}', [ProcessInstanceController::class, 'update']);
});

Route::middleware('auth:sanctum')->prefix('/process_logs')->group(function () {
    Route::get('/', [ProcessLogsController::class, 'list']);
});

