import React from 'react';
import AppLayout from '@/components/app-layout';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface Service {
    id: number;
    name: string;
    price: number;
    duration_minutes: number;
}

interface Booking {
    id: number;
    service: Service;
    scheduled_at: string;
    status: string;
    vehicle_info: string;
}

interface BookingStats {
    total: number;
    pending: number;
    confirmed: number;
    completed: number;
}

interface Props {
    upcomingBookings: Booking[];
    recentBookings: Booking[];
    bookingStats: BookingStats;
    [key: string]: unknown;
}

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
};

export default function CustomerDashboard({ upcomingBookings, recentBookings, bookingStats }: Props) {
    return (
        <AppLayout>
            <Head title="Customer Dashboard" />
            
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        👋 Welcome Back!
                    </h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Manage your car wash appointments and view your booking history
                    </p>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-4">
                    <Button asChild size="lg">
                        <Link href={route('bookings.create')}>
                            📅 Book New Appointment
                        </Link>
                    </Button>
                    <Button asChild variant="outline">
                        <Link href={route('services.index')}>
                            🔧 View Services
                        </Link>
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-6 md:grid-cols-4">
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl dark:bg-blue-900">
                                📊
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Bookings</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{bookingStats.total}</p>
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
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{bookingStats.completed}</p>
                            </div>
                        </div>
                    </div>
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
                        <div className="space-y-4">
                            {upcomingBookings.map((booking) => (
                                <div key={booking.id} className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                                    <div className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3">
                                                <h3 className="font-medium text-gray-900 dark:text-white">
                                                    {booking.service.name}
                                                </h3>
                                                <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusColors[booking.status as keyof typeof statusColors]}`}>
                                                    {booking.status}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                                {new Date(booking.scheduled_at).toLocaleString()} • {booking.vehicle_info}
                                            </p>
                                            <p className="text-sm font-medium text-blue-600">
                                                ${booking.service.price} • {booking.service.duration_minutes} minutes
                                            </p>
                                        </div>
                                        <Button asChild size="sm" variant="outline">
                                            <Link href={route('bookings.show', booking.id)}>
                                                View Details
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-gray-500 dark:text-gray-400 mb-4">
                                No upcoming appointments
                            </p>
                            <Button asChild>
                                <Link href={route('bookings.create')}>
                                    Book Your First Appointment
                                </Link>
                            </Button>
                        </div>
                    )}
                </div>

                {/* Recent Activity */}
                <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                    <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
                        📋 Recent Activity
                    </h2>
                    
                    {recentBookings.length > 0 ? (
                        <div className="space-y-3">
                            {recentBookings.slice(0, 5).map((booking) => (
                                <div key={booking.id} className="flex items-center justify-between border-b border-gray-200 pb-3 last:border-b-0 dark:border-gray-700">
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-white">
                                            {booking.service.name}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {new Date(booking.scheduled_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusColors[booking.status as keyof typeof statusColors]}`}>
                                        {booking.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 dark:text-gray-400">
                            No recent activity
                        </p>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}