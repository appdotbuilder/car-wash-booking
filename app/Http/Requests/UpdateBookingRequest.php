<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateBookingRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $booking = $this->route('booking');
        $user = auth()->user();

        // Allow users to update their own bookings, or staff/admin to update any booking
        return $user && (
            $booking->user_id === $user->id || 
            $user->isStaff() || 
            $user->isAdmin()
        );
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $user = auth()->user();
        
        $rules = [
            'scheduled_at' => 'sometimes|date|after:now',
            'customer_notes' => 'sometimes|nullable|string|max:500',
            'vehicle_info' => 'sometimes|required|string|max:100',
        ];

        // Only staff and admin can update status and staff notes
        if ($user && ($user->isStaff() || $user->isAdmin())) {
            $rules['status'] = 'sometimes|in:pending,confirmed,completed,cancelled';
            $rules['staff_notes'] = 'sometimes|nullable|string|max:500';
        }

        return $rules;
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'scheduled_at.date' => 'Please provide a valid date and time.',
            'scheduled_at.after' => 'Appointment must be scheduled for a future date.',
            'customer_notes.max' => 'Notes cannot exceed 500 characters.',
            'staff_notes.max' => 'Staff notes cannot exceed 500 characters.',
            'vehicle_info.required' => 'Vehicle information is required.',
            'vehicle_info.max' => 'Vehicle information cannot exceed 100 characters.',
            'status.in' => 'Invalid status selected.',
        ];
    }
}