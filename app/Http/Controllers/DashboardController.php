<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Service;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard based on user role.
     */
    public function index()
    {
        $user = auth()->user();
        
        if ($user->isCustomer()) {
            // Customer Dashboard Data
            $upcomingBookings = $user->bookings()
                ->with('service')
                ->where('scheduled_at', '>', now())
                ->where('status', '!=', 'cancelled')
                ->orderBy('scheduled_at')
                ->limit(5)
                ->get();

            $recentBookings = $user->bookings()
                ->with('service')
                ->latest('scheduled_at')
                ->limit(5)
                ->get();

            $bookingStats = [
                'total' => $user->bookings()->count(),
                'pending' => $user->bookings()->where('status', 'pending')->count(),
                'confirmed' => $user->bookings()->where('status', 'confirmed')->count(),
                'completed' => $user->bookings()->where('status', 'completed')->count(),
            ];

            return Inertia::render('dashboard/customer', [
                'upcomingBookings' => $upcomingBookings,
                'recentBookings' => $recentBookings,
                'bookingStats' => $bookingStats,
            ]);
        } 
        
        if ($user->isStaff()) {
            // Staff Dashboard Data
            $todayBookings = Booking::with(['user', 'service'])
                ->whereDate('scheduled_at', today())
                ->orderBy('scheduled_at')
                ->get();

            $upcomingBookings = Booking::with(['user', 'service'])
                ->where('scheduled_at', '>', now())
                ->where('status', '!=', 'cancelled')
                ->orderBy('scheduled_at')
                ->limit(10)
                ->get();

            $bookingStats = [
                'today' => Booking::whereDate('scheduled_at', today())->count(),
                'pending' => Booking::where('status', 'pending')->count(),
                'confirmed' => Booking::where('status', 'confirmed')->count(),
                'completed_today' => Booking::whereDate('scheduled_at', today())->where('status', 'completed')->count(),
            ];

            return Inertia::render('dashboard/staff', [
                'todayBookings' => $todayBookings,
                'upcomingBookings' => $upcomingBookings,
                'bookingStats' => $bookingStats,
            ]);
        }
        
        if ($user->isAdmin()) {
            // Admin Dashboard Data
            $recentBookings = Booking::with(['user', 'service'])
                ->latest('created_at')
                ->limit(10)
                ->get();

            $stats = [
                'total_users' => User::count(),
                'customers' => User::where('role', 'customer')->count(),
                'staff' => User::where('role', 'staff')->count(),
                'total_services' => Service::count(),
                'active_services' => Service::where('is_active', true)->count(),
                'total_bookings' => Booking::count(),
                'pending_bookings' => Booking::where('status', 'pending')->count(),
                'confirmed_bookings' => Booking::where('status', 'confirmed')->count(),
                'completed_bookings' => Booking::where('status', 'completed')->count(),
                'revenue_this_month' => Booking::where('status', 'completed')
                    ->whereMonth('scheduled_at', now()->month)
                    ->whereYear('scheduled_at', now()->year)
                    ->join('services', 'bookings.service_id', '=', 'services.id')
                    ->sum('services.price'),
            ];

            return Inertia::render('dashboard/admin', [
                'recentBookings' => $recentBookings,
                'stats' => $stats,
            ]);
        }
        
        return redirect()->route('home');
    }
}