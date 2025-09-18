<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Service>
 */
class ServiceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->randomElement([
                'Exterior Wash',
                'Interior Cleaning',
                'Full Detail',
                'Express Wash',
                'Premium Wash',
                'Deluxe Package'
            ]),
            'description' => fake()->paragraph(3),
            'price' => fake()->randomFloat(2, 15, 150),
            'duration_minutes' => fake()->randomElement([30, 45, 60, 90, 120, 180]),
            'is_active' => fake()->boolean(90), // 90% chance of being active
        ];
    }

    /**
     * Indicate that the service is inactive.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_active' => false,
        ]);
    }

    /**
     * Create an exterior wash service.
     */
    public function exteriorWash(): static
    {
        return $this->state(fn (array $attributes) => [
            'name' => 'Exterior Wash',
            'description' => 'Complete exterior cleaning including soap, rinse, and dry. Perfect for keeping your car looking fresh and clean.',
            'price' => 25.00,
            'duration_minutes' => 30,
        ]);
    }

    /**
     * Create an interior cleaning service.
     */
    public function interiorCleaning(): static
    {
        return $this->state(fn (array $attributes) => [
            'name' => 'Interior Cleaning',
            'description' => 'Thorough interior cleaning including vacuuming, dashboard cleaning, and window cleaning from inside.',
            'price' => 35.00,
            'duration_minutes' => 45,
        ]);
    }

    /**
     * Create a full detail service.
     */
    public function fullDetail(): static
    {
        return $this->state(fn (array $attributes) => [
            'name' => 'Full Detail',
            'description' => 'Complete interior and exterior detailing service. Includes wash, wax, tire shine, interior deep clean, and more.',
            'price' => 85.00,
            'duration_minutes' => 120,
        ]);
    }
}