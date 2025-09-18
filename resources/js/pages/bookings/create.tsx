import React from 'react';
import AppLayout from '@/components/app-layout';
import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface Service {
    id: number;
    name: string;
    description: string;
    price: number;
    duration_minutes: number;
}

interface Props {
    services: Service[];
    [key: string]: unknown;
}

export default function CreateBooking({ services }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        service_id: services[0]?.id || 0,
        scheduled_at: '',
        customer_notes: '',
        vehicle_info: '',
    });

    const selectedService = services.find(s => s.id === data.service_id);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('bookings.store'));
    };

    // Generate time slots (8 AM to 6 PM)
    const generateTimeSlots = () => {
        const slots = [];
        for (let hour = 8; hour <= 18; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                slots.push(time);
            }
        }
        return slots;
    };

    const timeSlots = generateTimeSlots();

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];

    return (
        <AppLayout>
            <Head title="Book Appointment" />
            
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        📅 Book Your Car Wash Appointment
                    </h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Choose your service, pick a time, and we'll take care of your car!
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Main Form */}
                    <div className="lg:col-span-2">
                        <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Service Selection */}
                                <div>
                                    <Label htmlFor="service_id">Select Service *</Label>
                                    <select
                                        id="service_id"
                                        value={data.service_id}
                                        onChange={(e) => setData('service_id', parseInt(e.target.value))}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-400 dark:focus:ring-blue-400"
                                        required
                                    >
                                        {services.map((service) => (
                                            <option key={service.id} value={service.id}>
                                                {service.name} - ${service.price} ({service.duration_minutes} min)
                                            </option>
                                        ))}
                                    </select>
                                    {errors.service_id && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                            {errors.service_id}
                                        </p>
                                    )}
                                </div>

                                {/* Date Selection */}
                                <div>
                                    <Label htmlFor="date">Select Date *</Label>
                                    <Input
                                        id="date"
                                        type="date"
                                        min={today}
                                        value={data.scheduled_at.split('T')[0] || ''}
                                        onChange={(e) => {
                                            const time = data.scheduled_at.split('T')[1] || '09:00';
                                            setData('scheduled_at', `${e.target.value}T${time}`);
                                        }}
                                        className="mt-1"
                                        required
                                    />
                                    {errors.scheduled_at && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                            {errors.scheduled_at}
                                        </p>
                                    )}
                                </div>

                                {/* Time Selection */}
                                <div>
                                    <Label htmlFor="time">Select Time *</Label>
                                    <select
                                        id="time"
                                        value={data.scheduled_at.split('T')[1] || ''}
                                        onChange={(e) => {
                                            const date = data.scheduled_at.split('T')[0] || today;
                                            setData('scheduled_at', `${date}T${e.target.value}`);
                                        }}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-400 dark:focus:ring-blue-400"
                                        required
                                    >
                                        <option value="">Choose a time</option>
                                        {timeSlots.map((time) => (
                                            <option key={time} value={time}>
                                                {time}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Vehicle Information */}
                                <div>
                                    <Label htmlFor="vehicle_info">Vehicle Information *</Label>
                                    <Input
                                        id="vehicle_info"
                                        type="text"
                                        value={data.vehicle_info}
                                        onChange={(e) => setData('vehicle_info', e.target.value)}
                                        placeholder="e.g., 2020 Honda Civic - ABC123"
                                        className="mt-1"
                                        required
                                    />
                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                        Include make, model, year, and license plate if possible
                                    </p>
                                    {errors.vehicle_info && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                            {errors.vehicle_info}
                                        </p>
                                    )}
                                </div>

                                {/* Special Instructions */}
                                <div>
                                    <Label htmlFor="customer_notes">Special Instructions (Optional)</Label>
                                    <textarea
                                        id="customer_notes"
                                        rows={3}
                                        value={data.customer_notes}
                                        onChange={(e) => setData('customer_notes', e.target.value)}
                                        placeholder="Any special requests or instructions for our team..."
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-400 dark:focus:ring-blue-400"
                                    />
                                    {errors.customer_notes && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                            {errors.customer_notes}
                                        </p>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <div className="flex gap-4">
                                    <Button type="submit" disabled={processing} className="flex-1">
                                        {processing ? 'Booking...' : '✅ Confirm Booking'}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => window.history.back()}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Booking Summary */}
                    <div className="space-y-6">
                        {selectedService && (
                            <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    📋 Booking Summary
                                </h3>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="text-2xl">
                                            {selectedService.name === 'Exterior Wash' && '🚿'}
                                            {selectedService.name === 'Interior Cleaning' && '🧽'}
                                            {selectedService.name === 'Full Detail' && '✨'}
                                            {selectedService.name === 'Express Wash' && '⚡'}
                                            {selectedService.name === 'Premium Wash' && '🌟'}
                                            {selectedService.name === 'Deluxe Package' && '👑'}
                                            {!['Exterior Wash', 'Interior Cleaning', 'Full Detail', 'Express Wash', 'Premium Wash', 'Deluxe Package'].includes(selectedService.name) && '🔧'}
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900 dark:text-white">
                                                {selectedService.name}
                                            </h4>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                {selectedService.duration_minutes} minutes
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                        {selectedService.description}
                                    </p>
                                    
                                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-lg font-medium text-gray-900 dark:text-white">
                                                Total:
                                            </span>
                                            <span className="text-2xl font-bold text-blue-600">
                                                ${selectedService.price}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Booking Info */}
                        <div className="rounded-lg bg-blue-50 p-6 dark:bg-blue-900/20">
                            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
                                📍 Location & Info
                            </h3>
                            <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
                                <p>📍 123 Car Wash Street, City, ST 12345</p>
                                <p>📞 (555) 123-WASH</p>
                                <p>🕒 Open: Mon-Sun 8:00 AM - 6:00 PM</p>
                            </div>
                            
                            <div className="mt-4 pt-4 border-t border-blue-200 dark:border-blue-800">
                                <p className="text-xs text-blue-700 dark:text-blue-300">
                                    💡 Tip: Arrive 5 minutes early for your appointment. 
                                    You can reschedule or cancel up to 2 hours before your booking time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}