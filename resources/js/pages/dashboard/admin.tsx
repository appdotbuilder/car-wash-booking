import React from 'react';
import AppLayout from '@/components/app-layout';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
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
}

interface Stats {
    total_users: number;
    customers: number;
    staff: number;
    total_services: number;
    active_services: number;
    total_bookings: number;
    pending_bookings: number;
    confirmed_bookings: number;
    completed_bookings: number;
    revenue_this_month: number;
}

interface Props {
    recentBookings: Booking[];
    stats: Stats;
    [key: string]: unknown;
}

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
};

export default function AdminDashboard({ recentBookings, stats }: Props) {
    return (
        <AppLayout>
            <Head title="Admin Dashboard" />
            
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        👑 Admin Dashboard
                    </h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Complete overview and management of the car wash system
                    </p>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-4">
                    <Button asChild size="lg">
                        <Link href={route('services.create')}>
                            ➕ Add Service
                        </Link>
                    </Button>
                    <Button asChild variant="outline">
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

                {/* Stats Overview */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl dark:bg-blue-900">
                                👥
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total_users}</p>
                                <p className="text-xs text-gray-500">{stats.customers} customers, {stats.staff} staff</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-2xl dark:bg-purple-900">
                                🔧
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Services</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total_services}</p>
                                <p className="text-xs text-gray-500">{stats.active_services} active</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-2xl dark:bg-green-900">
                                📊
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Bookings</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total_bookings}</p>
                                <p className="text-xs text-gray-500">{stats.completed_bookings} completed</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100 text-2xl dark:bg-yellow-900">
                                💰
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">This Month Revenue</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">${stats.revenue_this_month.toFixed(2)}</p>
                                <p className="text-xs text-gray-500">From completed bookings</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Booking Status Overview */}
                <div className="grid gap-6 md:grid-cols-3">
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100 text-2xl dark:bg-yellow-900">
                                ⏳
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Bookings</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.pending_bookings}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl dark:bg-blue-900">
                                ✅
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Confirmed Bookings</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.confirmed_bookings}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-2xl dark:bg-green-900">
                                🎉
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed Bookings</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.completed_bookings}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Bookings */}
                <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                            📋 Recent Bookings
                        </h2>
                        <Button asChild variant="outline" size="sm">
                            <Link href={route('bookings.index')}>
                                View All Bookings
                            </Link>
                        </Button>
                    </div>
                    
                    {recentBookings.length > 0 ? (
                        <div className="overflow-hidden">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead className="bg-gray-50 dark:bg-gray-700">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                            Customer
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                            Service
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                            Date & Time
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                                    {recentBookings.map((booking) => (
                                        <tr key={booking.id}>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                        {booking.user.name}
                                                    </p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        {booking.user.email}
                                                    </p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                        {booking.service.name}
                                                    </p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        ${booking.service.price} • {booking.service.duration_minutes}min
                                                    </p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                                {new Date(booking.scheduled_at).toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[booking.status as keyof typeof statusColors]}`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <Button asChild size="sm" variant="outline">
                                                    <Link href={route('bookings.show', booking.id)}>
                                                        View Details
                                                    </Link>
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-gray-500 dark:text-gray-400">
                                No bookings found
                            </p>
                        </div>
                    )}
                </div>

                {/* System Health */}
                <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            📈 Quick Stats
                        </h3>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600 dark:text-gray-400">User Roles</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                    {stats.customers} customers, {stats.staff} staff
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Active Services</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                    {stats.active_services} of {stats.total_services}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Conversion Rate</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                    {stats.total_bookings > 0 ? Math.round((stats.completed_bookings / stats.total_bookings) * 100) : 0}%
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            🎯 Quick Actions
                        </h3>
                        <div className="space-y-3">
                            <Button asChild className="w-full justify-start" variant="outline">
                                <Link href={route('services.create')}>
                                    ➕ Add New Service
                                </Link>
                            </Button>
                            <Button asChild className="w-full justify-start" variant="outline">
                                <Link href={route('bookings.index')}>
                                    📋 Manage All Bookings
                                </Link>
                            </Button>
                            <Button asChild className="w-full justify-start" variant="outline">
                                <Link href={route('services.index')}>
                                    🔧 Service Management
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}