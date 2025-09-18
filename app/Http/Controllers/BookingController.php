<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBookingRequest;
use App\Http\Requests\UpdateBookingRequest;
use App\Models\Booking;
use App\Models\Service;
use Inertia\Inertia;

class BookingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();
        
        if ($user->isCustomer()) {
            // Customers see only their bookings
            $bookings = $user->bookings()
                ->with('service')
                ->latest('scheduled_at')
                ->paginate(10);
        } else {
            // Staff and admin see all bookings
            $bookings = Booking::with(['user', 'service'])
                ->latest('scheduled_at')
                ->paginate(10);
        }
        
        return Inertia::render('bookings/index', [
            'bookings' => $bookings
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $services = Service::active()->get();
        
        return Inertia::render('bookings/create', [
            'services' => $services
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBookingRequest $request)
    {
        $booking = Booking::create([
            ...$request->validated(),
            'user_id' => auth()->id(),
            'status' => 'pending',
        ]);

        return redirect()->route('bookings.show', $booking)
            ->with('success', 'Booking created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Booking $booking)
    {
        // Ensure users can only see their own bookings unless they're staff/admin
        $user = auth()->user();
        if ($user->isCustomer() && $booking->user_id !== $user->id) {
            abort(403);
        }

        $booking->load(['user', 'service']);
        
        return Inertia::render('bookings/show', [
            'booking' => $booking
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Booking $booking)
    {
        // Ensure users can only edit their own bookings unless they're staff/admin
        $user = auth()->user();
        if ($user->isCustomer() && $booking->user_id !== $user->id) {
            abort(403);
        }

        $services = Service::active()->get();
        $booking->load('service');
        
        return Inertia::render('bookings/edit', [
            'booking' => $booking,
            'services' => $services
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateBookingRequest $request, Booking $booking)
    {
        $booking->update($request->validated());

        return redirect()->route('bookings.show', $booking)
            ->with('success', 'Booking updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Booking $booking)
    {
        // Ensure users can only delete their own bookings unless they're staff/admin
        $user = auth()->user();
        if ($user->isCustomer() && $booking->user_id !== $user->id) {
            abort(403);
        }

        $booking->delete();

        return redirect()->route('bookings.index')
            ->with('success', 'Booking cancelled successfully.');
    }
}