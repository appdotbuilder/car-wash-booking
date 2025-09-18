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

interface PaginationData {
    data: Service[];
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
    meta: {
        current_page: number;
        from: number;
        last_page: number;
        per_page: number;
        to: number;
        total: number;
    };
}

interface Props {
    services: PaginationData;
    [key: string]: unknown;
}

export default function ServicesIndex({ services }: Props) {
    const { auth } = usePage<SharedData>().props;

    return (
        <AppLayout>
            <Head title="Our Services" />
            
            <div className="space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            🔧 Our Car Wash Services
                        </h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Professional car care services to keep your vehicle looking its best
                        </p>
                    </div>
                    
                    {auth.user && (auth.user.role === 'staff' || auth.user.role === 'admin') && (
                        <Button asChild>
                            <Link href={route('services.create')}>
                                ➕ Add Service
                            </Link>
                        </Button>
                    )}
                </div>

                {/* Services Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {services.data.map((service) => (
                        <div 
                            key={service.id} 
                            className={`rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md dark:bg-gray-800 dark:ring-gray-700 ${
                                !service.is_active ? 'opacity-60' : ''
                            }`}
                        >
                            {/* Service Icon */}
                            <div className="mb-4 text-4xl">
                                {service.name === 'Exterior Wash' && '🚿'}
                                {service.name === 'Interior Cleaning' && '🧽'}
                                {service.name === 'Full Detail' && '✨'}
                                {service.name === 'Express Wash' && '⚡'}
                                {service.name === 'Premium Wash' && '🌟'}
                                {service.name === 'Deluxe Package' && '👑'}
                                {!['Exterior Wash', 'Interior Cleaning', 'Full Detail', 'Express Wash', 'Premium Wash', 'Deluxe Package'].includes(service.name) && '🔧'}
                            </div>

                            {/* Service Header */}
                            <div className="mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        {service.name}
                                    </h3>
                                    {!service.is_active && (
                                        <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-300">
                                            Inactive
                                        </span>
                                    )}
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 line-clamp-3">
                                    {service.description}
                                </p>
                            </div>

                            {/* Service Details */}
                            <div className="mb-6 space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Price:</span>
                                    <span className="text-2xl font-bold text-blue-600">
                                        ${service.price}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Duration:</span>
                                    <span className="text-sm text-gray-900 dark:text-white">
                                        {service.duration_minutes} minutes
                                    </span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                {auth.user && service.is_active && (
                                    <Button asChild className="flex-1">
                                        <Link 
                                            href={route('bookings.create')}
                                            data={{ service_id: service.id }}
                                        >
                                            Book Now
                                        </Link>
                                    </Button>
                                )}
                                
                                <Button asChild variant="outline" size="sm">
                                    <Link href={route('services.show', service.id)}>
                                        Details
                                    </Link>
                                </Button>

                                {auth.user && (auth.user.role === 'staff' || auth.user.role === 'admin') && (
                                    <>
                                        <Button asChild variant="outline" size="sm">
                                            <Link href={route('services.edit', service.id)}>
                                                Edit
                                            </Link>
                                        </Button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {services.data.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">🔧</div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                            No services available
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Check back later for available car wash services.
                        </p>
                        {auth.user && (auth.user.role === 'staff' || auth.user.role === 'admin') && (
                            <Button asChild>
                                <Link href={route('services.create')}>
                                    Add First Service
                                </Link>
                            </Button>
                        )}
                    </div>
                )}

                {/* Pagination */}
                {services.meta.last_page > 1 && (
                    <div className="flex items-center justify-center space-x-2">
                        {services.links.map((link, index) => (
                            <div key={index}>
                                {link.url ? (
                                    <Link
                                        href={link.url}
                                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                            link.active
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ) : (
                                    <span 
                                        className="px-3 py-2 rounded-lg text-sm font-medium text-gray-400 cursor-not-allowed"
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}