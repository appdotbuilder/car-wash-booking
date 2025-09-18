<?php

namespace Database\Factories;

use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Booking>
 */
class BookingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'service_id' => Service::factory(),
            'scheduled_at' => fake()->dateTimeBetween('+1 day', '+30 days'),
            'status' => fake()->randomElement(['pending', 'confirmed', 'completed', 'cancelled']),
            'customer_notes' => fake()->optional()->sentence(),
            'staff_notes' => fake()->optional()->sentence(),
            'vehicle_info' => fake()->randomElement([
                '2020 Honda Civic - ABC123',
                '2019 Toyota Camry - XYZ789',
                '2021 Ford F-150 - DEF456',
                '2018 BMW X5 - GHI012',
                '2022 Tesla Model 3 - JKL345'
            ]),
        ];
    }

    /**
     * Indicate that the booking is pending.
     */
    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'pending',
            'scheduled_at' => fake()->dateTimeBetween('+1 day', '+14 days'),
        ]);
    }

    /**
     * Indicate that the booking is confirmed.
     */
    public function confirmed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'confirmed',
            'scheduled_at' => fake()->dateTimeBetween('+1 day', '+14 days'),
        ]);
    }

    /**
     * Indicate that the booking is completed.
     */
    public function completed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'completed',
            'scheduled_at' => fake()->dateTimeBetween('-30 days', '-1 day'),
            'staff_notes' => 'Service completed successfully.',
        ]);
    }

    /**
     * Indicate that the booking is cancelled.
     */
    public function cancelled(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'cancelled',
            'scheduled_at' => fake()->dateTimeBetween('-7 days', '+7 days'),
        ]);
    }
}