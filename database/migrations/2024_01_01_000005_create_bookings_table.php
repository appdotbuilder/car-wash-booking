<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('service_id')->constrained()->onDelete('cascade');
            $table->dateTime('scheduled_at')->comment('Date and time for the car wash appointment');
            $table->enum('status', ['pending', 'confirmed', 'completed', 'cancelled'])->default('pending');
            $table->text('customer_notes')->nullable()->comment('Special instructions from customer');
            $table->text('staff_notes')->nullable()->comment('Internal notes from staff');
            $table->string('vehicle_info')->nullable()->comment('Car make, model, license plate');
            $table->timestamps();
            
            $table->index(['user_id', 'status']);
            $table->index(['status', 'scheduled_at']);
            $table->index('scheduled_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};