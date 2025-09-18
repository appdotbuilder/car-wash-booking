<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class CarWashSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@carwash.test',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'phone' => '555-0001',
        ]);

        // Create staff users
        $staff1 = User::create([
            'name' => 'John Staff',
            'email' => 'staff1@carwash.test',
            'password' => Hash::make('password'),
            'role' => 'staff',
            'phone' => '555-0002',
        ]);

        $staff2 = User::create([
            'name' => 'Sarah Staff',
            'email' => 'staff2@carwash.test',
            'password' => Hash::make('password'),
            'role' => 'staff',
            'phone' => '555-0003',
        ]);

        // Create customer users
        $customers = User::factory()->count(10)->create([
            'role' => 'customer',
        ]);

        // Create default services
        $services = [
            [
                'name' => 'Exterior Wash',
                'description' => 'Complete exterior cleaning including soap, rinse, and dry. Perfect for keeping your car looking fresh and clean.',
                'price' => 25.00,
                'duration_minutes' => 30,
                'is_active' => true,
            ],
            [
                'name' => 'Interior Cleaning',
                'description' => 'Thorough interior cleaning including vacuuming, dashboard cleaning, and window cleaning from inside.',
                'price' => 35.00,
                'duration_minutes' => 45,
                'is_active' => true,
            ],
            [
                'name' => 'Full Detail',
                'description' => 'Complete interior and exterior detailing service. Includes wash, wax, tire shine, interior deep clean, and more.',
                'price' => 85.00,
                'duration_minutes' => 120,
                'is_active' => true,
            ],
            [
                'name' => 'Express Wash',
                'description' => 'Quick exterior wash for customers on the go. Basic soap and rinse service.',
                'price' => 15.00,
                'duration_minutes' => 15,
                'is_active' => true,
            ],
            [
                'name' => 'Premium Wash',
                'description' => 'Premium exterior wash with wax, tire shine, and interior vacuum.',
                'price' => 45.00,
                'duration_minutes' => 60,
                'is_active' => true,
            ],
            [
                'name' => 'Deluxe Package',
                'description' => 'Our most comprehensive service including full detail, engine cleaning, and protective coating.',
                'price' => 120.00,
                'duration_minutes' => 180,
                'is_active' => true,
            ],
        ];

        $createdServices = collect($services)->map(function ($service) {
            return Service::create($service);
        });

        // Create sample bookings
        foreach ($customers as $customer) {
            // Create 1-3 bookings per customer
            $bookingCount = random_int(1, 3);
            
            for ($i = 0; $i < $bookingCount; $i++) {
                Booking::create([
                    'user_id' => $customer->id,
                    'service_id' => $createdServices->random()->id,
                    'scheduled_at' => now()->addDays(random_int(1, 30))->addHours(random_int(8, 18)),
                    'status' => fake()->randomElement(['pending', 'confirmed']),
                    'customer_notes' => fake()->optional(0.3)->sentence(),
                    'vehicle_info' => fake()->randomElement([
                        '2020 Honda Civic - ABC123',
                        '2019 Toyota Camry - XYZ789',
                        '2021 Ford F-150 - DEF456',
                        '2018 BMW X5 - GHI012',
                        '2022 Tesla Model 3 - JKL345',
                        '2020 Subaru Outback - MNO678',
                        '2019 Chevrolet Silverado - PQR901',
                    ]),
                ]);
            }
        }

        // Create some completed bookings
        Booking::factory()->count(15)->completed()->create([
            'user_id' => $customers->random()->id,
            'service_id' => $createdServices->random()->id,
        ]);
    }
}