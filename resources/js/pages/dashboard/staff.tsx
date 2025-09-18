import React from 'react';
import AppLayout from '@/components/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface User {
    id: number;
    name: string;
    email: string;
    phone?: string;
}

interface Service {
    id: number;
    name: string;
    price: number;
    duration_minutes: number;
}

interface Booking {
    id: number;
    user: User;
    service: Service;
    scheduled_at: string;
    status: string;
    vehicle_info: string;
    customer_notes?: string;
    staff_notes?: string;
}

interface BookingStats {
    today: number;
    pending: number;
    confirmed: number;
    completed_today: number;
}

interface Props {
    todayBookings: Booking[];
    upcomingBookings: Booking[];
    bookingStats: BookingStats;
    [key: string]: unknown;
}

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
};

export default function StaffDashboard({ todayBookings, upcomingBookings, bookingStats }: Props) {
    const handleStatusUpdate = (bookingId: number, newStatus: string) => {
        router.put(route('bookings.update', bookingId), {
            status: newStatus,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <AppLayout>
            <Head title="Staff Dashboard" />
            
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        👨‍💼 Staff Dashboard
                    </h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Manage appointments and track daily operations
                    </p>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-4">
                    <Button asChild size="lg">
                        <Link href={route('bookings.index')}>
                            📋 All Bookings
                        </Link>
                    </Button>
                    <Button asChild variant="outline">
                        <Link href={route('services.index')}>
                            🔧 Manage Services
                        </Link>
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-6 md:grid-cols-4">
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl dark:bg-blue-900">
                                📅
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Today's Appointments</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{bookingStats.today}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100 text-2xl dark:bg-yellow-900">
                                ⏳
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{bookingStats.pending}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl dark:bg-blue-900">
                                ✅
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Confirmed</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{bookingStats.confirmed}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-2xl dark:bg-green-900">
                                🎉
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed Today</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{bookingStats.completed_today}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Today's Schedule */}
                <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                    <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
                        📋 Today's Schedule
                    </h2>
                    
                    {todayBookings.length > 0 ? (
                        <div className="space-y-4">
                            {todayBookings.map((booking) => (
                                <div key={booking.id} className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="font-medium text-gray-900 dark:text-white">
                                                    {new Date(booking.scheduled_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {booking.service.name}
                                                </h3>
                                                <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusColors[booking.status as keyof typeof statusColors]}`}>
                                                    {booking.status}
                                                </span>
                                            </div>
                                            <div className="grid gap-1 text-sm text-gray-600 dark:text-gray-400">
                                                <p><strong>Customer:</strong> {booking.user.name} ({booking.user.email})</p>
                                                <p><strong>Vehicle:</strong> {booking.vehicle_info}</p>
                                                <p><strong>Duration:</strong> {booking.service.duration_minutes} minutes • <strong>Price:</strong> ${booking.service.price}</p>
                                                {booking.customer_notes && (
                                                    <p><strong>Notes:</strong> {booking.customer_notes}</p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex gap-2 ml-4">
                                            {booking.status === 'pending' && (
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                                                >
                                                    Confirm
                                                </Button>
                                            )}
                                            {booking.status === 'confirmed' && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-900 dark:text-green-300"
                                                    onClick={() => handleStatusUpdate(booking.id, 'completed')}
                                                >
                                                    Complete
                                                </Button>
                                            )}
                                            <Button asChild size="sm" variant="outline">
                                                <Link href={route('bookings.show', booking.id)}>
                                                    Details
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-gray-500 dark:text-gray-400">
                                No appointments scheduled for today
                            </p>
                        </div>
                    )}
                </div>

                {/* Upcoming Appointments */}
                <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                            🗓️ Upcoming Appointments
                        </h2>
                        <Button asChild variant="outline" size="sm">
                            <Link href={route('bookings.index')}>
                                View All
                            </Link>
                        </Button>
                    </div>
                    
                    {upcomingBookings.length > 0 ? (
                        <div className="space-y-3">
                            {upcomingBookings.map((booking) => (
                                <div key={booking.id} className="flex items-center justify-between border-b border-gray-200 pb-3 last:border-b-0 dark:border-gray-700">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-medium text-gray-900 dark:text-white">
                                                {booking.service.name} - {booking.user.name}
                                            </p>
                                            <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusColors[booking.status as keyof typeof statusColors]}`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {new Date(booking.scheduled_at).toLocaleString()} • {booking.vehicle_info}
                                        </p>
                                    </div>
                                    <Button asChild size="sm" variant="outline">
                                        <Link href={route('bookings.show', booking.id)}>
                                            View
                                        </Link>
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 dark:text-gray-400">
                            No upcoming appointments
                        </p>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}