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
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Service name like Exterior Wash, Interior Cleaning');
            $table->text('description')->comment('Detailed description of the service');
            $table->decimal('price', 8, 2)->comment('Service price in dollars');
            $table->integer('duration_minutes')->comment('Estimated duration in minutes');
            $table->boolean('is_active')->default(true)->comment('Whether service is available for booking');
            $table->timestamps();
            
            $table->index('is_active');
            $table->index(['is_active', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};