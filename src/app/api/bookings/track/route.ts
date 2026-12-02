
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Booking } from '@/models';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        // Only plain strings are accepted, so objects like {"$ne": null} cannot reach the query.
        const reference = typeof body?.reference === 'string' ? body.reference.trim() : '';
        const email = typeof body?.email === 'string' ? body.email.trim() : '';

        if (!reference || !email) {
            return NextResponse.json(
                { success: false, message: 'Booking reference and email are required' },
                { status: 400 }
            );
        }

        if (!/^[a-f0-9]{24}$/i.test(reference) || email.length > 254) {
            return NextResponse.json(
                { success: false, message: 'Invalid booking reference format' },
                { status: 400 }
            );
        }

        // Find the booking by ID, then compare the email exactly (case insensitive).
        // The email is never used as a regex, so it cannot match other people's bookings.
        await dbConnect();
        const found = await Booking.findById(reference);
        const booking = found && typeof found.email === 'string' && found.email.toLowerCase() === email.toLowerCase() ? found : null;

        if (!booking) {
            return NextResponse.json(
                { success: false, message: 'Booking not found. Please check your reference and email.' },
                { status: 404 }
            );
        }

        // Return only safe, relevant information
        return NextResponse.json({
            success: true,
            booking: {
                id: booking._id,
                status: booking.status,
                createdAt: booking.createdAt,
                date: booking.date,
                time: booking.time,
                pickup: booking.pickup,
                dropoff: booking.dropoff,
                vehicle: booking.vehicle,
                passengers: booking.passengers,
                // Driver Details (if assigned)
                valet: booking.valet ? {
                    name: booking.valet.name,
                    phone: booking.valet.phone, // Assuming structure, verify schema if possible needed
                    plateNumber: booking.valet.plateNumber
                } : null
            }
        });

    } catch (error) {
        console.error('Track booking error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal server error' },
            { status: 500 }
        );
    }
}
