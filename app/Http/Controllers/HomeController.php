<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the home page with featured services.
     */
    public function index()
    {
        $featuredServices = Service::active()
            ->orderBy('price')
            ->limit(6)
            ->get();

        return Inertia::render('home', [
            'featuredServices' => $featuredServices
        ]);
    }
}