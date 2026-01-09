'use server';

import { prisma } from '@/lib/db';
import { z } from 'zod';

const FeedbackSchema = z.object({
    rating: z.coerce.number().min(1).max(5),
    comment: z.string().optional(),
    restaurantId: z.string(),
});

export async function submitFeedback(formData: FormData) {
    const validated = FeedbackSchema.safeParse({
        rating: formData.get('rating'),
        comment: formData.get('comment'),
        restaurantId: formData.get('restaurantId'),
    });

    if (!validated.success) return { error: 'Invalid feedback' };

    try {
        await prisma.feedback.create({
            data: validated.data,
        });
        return { success: true };
    } catch (error) {
        return { error: 'Failed to submit feedback' };
    }
}
