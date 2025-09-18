import React from 'react';
import AppLayout from '@/components/app-layout';
import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { type SharedData } from '@/types';

interface Service {
    id: number;
    name: string;
    description: string;
    price: number;
    duration_minutes: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

interface Props {
    service: Service;
    [key: string]: unknown;
}

export default function ServiceShow({ service }: Props) {
    const { auth } = usePage<SharedData>().props;

    return (
        <AppLayout>
            <Head title={service.name} />
            
            <div className="space-y-8">
                {/* Breadcrumbs */}
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <Link 
                        href={route('services.index')} 
                        className="hover:text-blue-600 transition-colors"
                    >
                        Services
                    </Link>
                    <span>›</span>
                    <span className="text-gray-900 dark:text-white">{service.name}</span>
                </div>

                {/* Header */}
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="text-5xl">
                                {service.name === 'Exterior Wash' && '🚿'}
                                {service.name === 'Interior Cleaning' && '🧽'}
                                {service.name === 'Full Detail' && '✨'}
                                {service.name === 'Express Wash' && '⚡'}
                                {service.name === 'Premium Wash' && '🌟'}
                                {service.name === 'Deluxe Package' && '👑'}
                                {!['Exterior Wash', 'Interior Cleaning', 'Full Detail', 'Express Wash', 'Premium Wash', 'Deluxe Package'].includes(service.name) && '🔧'}
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                    {service.name}
                                </h1>
                                {!service.is_active && (
                                    <span className="inline-block mt-1 rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800 dark:bg-red-900 dark:text-red-300">
                                        Service Currently Unavailable
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex gap-3">
                        {auth.user && service.is_active && (
                            <Button asChild size="lg">
                                <Link 
                                    href={route('bookings.create')}
                                    data={{ service_id: service.id }}
                                >
                                    📅 Book This Service
                                </Link>
                            </Button>
                        )}
                        
                        {auth.user && (auth.user.role === 'staff' || auth.user.role === 'admin') && (
                            <Button asChild variant="outline">
                                <Link href={route('services.edit', service.id)}>
                                    ✏️ Edit Service
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>

                {/* Service Details Grid */}
                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                📋 Service Description
                            </h2>
                            <div className="prose prose-gray max-w-none dark:prose-invert">
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Pricing Card */}
                        <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                💰 Pricing & Duration
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Price:</span>
                                    <span className="text-3xl font-bold text-blue-600">
                                        ${service.price}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Duration:</span>
                                    <span className="text-lg font-medium text-gray-900 dark:text-white">
                                        {service.duration_minutes} minutes
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Status:</span>
                                    <span className={`rounded-full px-2 py-1 text-sm font-medium ${
                                        service.is_active 
                                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' 
                                            : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                                    }`}>
                                        {service.is_active ? 'Available' : 'Unavailable'}
                                    </span>
                                </div>
                            </div>
                            
                            {auth.user && service.is_active && (
                                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                                    <Button asChild className="w-full">
                                        <Link 
                                            href={route('bookings.create')}
                                            data={{ service_id: service.id }}
                                        >
                                            Book Now
                                        </Link>
                                    </Button>
                                </div>
                            )}
                            
                            {!auth.user && service.is_active && (
                                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                        Sign in to book this service
                                    </p>
                                    <div className="flex gap-2">
                                        <Button asChild className="flex-1">
                                            <Link href={route('login')}>
                                                Login
                                            </Link>
                                        </Button>
                                        <Button asChild variant="outline" className="flex-1">
                                            <Link href={route('register')}>
                                                Sign Up
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Quick Info */}
                        <div className="rounded-lg bg-blue-50 p-6 dark:bg-blue-900/20">
                            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
                                ℹ️ How It Works
                            </h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex items-start gap-3">
                                    <span className="text-blue-600">1️⃣</span>
                                    <span className="text-blue-800 dark:text-blue-200">
                                        Book your preferred time slot
                                    </span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-blue-600">2️⃣</span>
                                    <span className="text-blue-800 dark:text-blue-200">
                                        Arrive with your vehicle
                                    </span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-blue-600">3️⃣</span>
                                    <span className="text-blue-800 dark:text-blue-200">
                                        Our team handles the rest!
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Back Navigation */}
                <div className="flex justify-start">
                    <Button asChild variant="outline">
                        <Link href={route('services.index')}>
                            ← Back to Services
                        </Link>
                    </Button>
                </div>
            </div>
        </AppLayout>
    );
}