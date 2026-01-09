'use server';

import { prisma } from '@/lib/db';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const SettingsSchema = z.object({
    name: z.string().min(2),
    description: z.string().optional(),
    address: z.string().optional(),
    phone: z.string().optional(),
    themeColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'),
    isActive: z.coerce.boolean(),
});

export async function updateRestaurantSettings(restaurantId: string, formData: FormData) {
    const validated = SettingsSchema.safeParse({
        name: formData.get('name'),
        description: formData.get('description'),
        address: formData.get('address'),
        phone: formData.get('phone'),
        themeColor: formData.get('themeColor'),
        isActive: formData.get('isActive') === 'on',
    });

    if (!validated.success) return { error: 'Invalid fields' };

    try {
        await prisma.restaurant.update({
            where: { id: restaurantId },
            data: validated.data,
        });
        revalidatePath(`/dashboard/restaurants/${restaurantId}/settings`);
        return { success: true };
    } catch (error) {
        return { error: 'Failed to update settings' };
    }
}
