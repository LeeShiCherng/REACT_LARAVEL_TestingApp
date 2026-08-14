<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmployeeController;

Route::get('/employee', [EmployeeController::class, 'show']);
Route::post('/employee', [EmployeeController::class,'store']);
