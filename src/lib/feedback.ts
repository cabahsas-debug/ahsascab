// Feedback form definition, shared by the /feedback form (client) and /api/feedback (server).
import { z } from 'zod';

export const FEEDBACK_ROUTES = [
    'Jeddah Airport to Makkah',
    'Makkah hotel to Jeddah Airport',
    'Makkah to Madinah',
    'Madinah to Makkah',
    'Madinah Airport to hotel',
    'Jeddah Airport to Madinah hotel',
    'Ziyarat',
    'Other',
] as const;

export const STAR_QUESTIONS = [
    { key: 'booking', label: 'Booking: was it quick and clear?' },
    { key: 'pickup', label: 'Pickup: was your driver on time and easy to find?' },
    { key: 'driverRating', label: 'Driver: polite, helpful with bags, safe driving?' },
    { key: 'car', label: 'Car: clean, cool and the right size for your group?' },
] as const;

export const CHOICE_QUESTIONS = [
    { key: 'fareAsAgreed', label: 'Fare: was it the same as agreed?', options: ['Yes', 'No'] },
    { key: 'language', label: 'Language: could you speak with your driver easily?', options: ['Yes', 'No'] },
    { key: 'bookAgain', label: 'Would you book Ahsas Cab again?', options: ['Yes', 'Maybe', 'No'] },
] as const;

const oneLine = (max: number) => z.string().trim().max(max).regex(/^[^\r\n<>]*$/, 'Invalid characters').optional().or(z.literal(''));
const stars = z.number().int().min(1).max(5).optional();

export const FeedbackSchema = z.object({
    name: oneLine(100),
    contact: oneLine(254),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal('')),
    route: z.enum(FEEDBACK_ROUTES).optional().or(z.literal('')),
    driver: oneLine(60),
    booking: stars,
    pickup: stars,
    driverRating: stars,
    car: stars,
    fareAsAgreed: z.enum(['Yes', 'No']).optional(),
    language: z.enum(['Yes', 'No']).optional(),
    bookAgain: z.enum(['Yes', 'Maybe', 'No']).optional(),
    message: z.string().trim().min(5, 'Please write a few words').max(3000),
    /** Honeypot: real visitors never see or fill this field. */
    website: z.string().max(500).optional(),
});

export type Feedback = z.infer<typeof FeedbackSchema>;

/** Plain-text summary, used for the owner email and the WhatsApp fallback. */
export function feedbackSummary(f: Feedback): string[] {
    const star = (n?: number) => (n ? `${n}/5` : '-');
    return [
        `Name: ${f.name || 'Not given'}`,
        `Contact: ${f.contact || 'Not given'}`,
        `Date: ${f.date || '-'}`,
        `Route: ${f.route || '-'}`,
        `Driver: ${f.driver || '-'}`,
        `Booking: ${star(f.booking)}`,
        `Fare as agreed: ${f.fareAsAgreed || '-'}`,
        `Pickup: ${star(f.pickup)}`,
        `Driver rating: ${star(f.driverRating)}`,
        `Car: ${star(f.car)}`,
        `Language: ${f.language || '-'}`,
        `Book again: ${f.bookAgain || '-'}`,
        `Message: ${f.message}`,
    ];
}
