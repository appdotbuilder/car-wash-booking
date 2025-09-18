<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreBookingRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'service_id' => 'required|exists:services,id',
            'scheduled_at' => 'required|date|after:now',
            'customer_notes' => 'nullable|string|max:500',
            'vehicle_info' => 'required|string|max:100',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'service_id.required' => 'Please select a service.',
            'service_id.exists' => 'Selected service is not available.',
            'scheduled_at.required' => 'Please select a date and time.',
            'scheduled_at.date' => 'Please provide a valid date and time.',
            'scheduled_at.after' => 'Appointment must be scheduled for a future date.',
            'vehicle_info.required' => 'Vehicle information is required.',
            'vehicle_info.max' => 'Vehicle information cannot exceed 100 characters.',
            'customer_notes.max' => 'Notes cannot exceed 500 characters.',
        ];
    }
}