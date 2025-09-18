import React from 'react';
import AppLayout from '@/components/app-layout';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface Service {
    id: number;
    name: string;
    description: string;
    price: number;
    duration_minutes: number;
    is_active: boolean;
}

interface Props {
    featuredServices: Service[];
    [key: string]: unknown;
}

export default function Home({ featuredServices }: Props) {
    return (
        <AppLayout>
            <Head title="Car Wash Services" />
            
            <div className="space-y-8">
                {/* Hero Section */}
                <div className="rounded-lg bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white">
                    <div className="max-w-4xl">
                        <h1 className="mb-4 text-4xl font-bold">
                            🚗✨ Welcome to SparkleWash
                        </h1>
                        <p className="mb-6 text-lg opacity-90">
                            Professional car wash services with convenient online booking. 
                            Keep your car looking its best with our expert cleaning services.
                        </p>
                        <div className="flex gap-4">
                            <Button asChild size="lg">
                                <Link href={route('bookings.create')}>
                                    Book Appointment 📅
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-800">
                                <Link href={route('bookings.index')}>
                                    My Bookings
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid gap-6 md:grid-cols-3">
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-2xl dark:bg-green-900">
                                ⚡
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Quick Service</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">15-180 min</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl dark:bg-blue-900">
                                💰
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Starting From</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">$15</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-2xl dark:bg-purple-900">
                                ⭐
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Services</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{featuredServices.length}+</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Featured Services */}
                <div>
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                            🔧 Our Services
                        </h2>
                        <Button asChild variant="outline">
                            <Link href={route('services.index')}>
                                View All Services
                            </Link>
                        </Button>
                    </div>
                    
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {featuredServices.map((service) => (
                            <div key={service.id} className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-shadow hover:shadow-md dark:bg-gray-800 dark:ring-gray-700">
                                <div className="mb-3">
                                    <div className="mb-2 text-3xl">
                                        {service.name === 'Exterior Wash' && '🚿'}
                                        {service.name === 'Interior Cleaning' && '🧽'}
                                        {service.name === 'Full Detail' && '✨'}
                                        {service.name === 'Express Wash' && '⚡'}
                                        {service.name === 'Premium Wash' && '🌟'}
                                        {service.name === 'Deluxe Package' && '👑'}
                                        {!['Exterior Wash', 'Interior Cleaning', 'Full Detail', 'Express Wash', 'Premium Wash', 'Deluxe Package'].includes(service.name) && '🔧'}
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        {service.name}
                                    </h3>
                                </div>
                                <p className="mb-4 text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                                    {service.description}
                                </p>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-2xl font-bold text-blue-600">
                                            ${service.price}
                                        </span>
                                        <p className="text-sm text-gray-500">
                                            {service.duration_minutes} minutes
                                        </p>
                                    </div>
                                    <Button asChild size="sm">
                                        <Link 
                                            href={route('bookings.create')} 
                                            data={{ service_id: service.id }}
                                        >
                                            Book Now
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How It Works */}
                <div className="rounded-lg bg-gray-50 p-8 dark:bg-gray-800/50">
                    <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-white">
                        🚀 How It Works
                    </h2>
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="text-center">
                            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl dark:bg-blue-900">
                                1️⃣
                            </div>
                            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                                Choose Service
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Select from our range of professional car wash services
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl dark:bg-blue-900">
                                2️⃣
                            </div>
                            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                                Book Time Slot
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Pick your preferred date and time for the service
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl dark:bg-blue-900">
                                3️⃣
                            </div>
                            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                                Get It Done
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Our professional team will take care of your car
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}