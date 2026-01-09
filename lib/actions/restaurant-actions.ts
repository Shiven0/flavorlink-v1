'use server';

import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

const RestaurantSchema = z.object({
    name: z.string().min(2),
    slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase, numbers, and hyphens only'),
    address: z.string().optional(),
    phone: z.string().optional(),
    description: z.string().optional(),
});

export async function createRestaurant(formData: FormData) {
    const session = await auth();
    if (!session?.user?.id) return { error: 'Not authenticated' };

    const user = await prisma.user.findUnique({ where: { id: session.user.id } });
    if (!user) return { error: 'User not found' };

    // Check if user is OWNER and already has a restaurant
    if (user.role === 'OWNER') {
        const existingRestaurant = await prisma.restaurant.findFirst({
            where: { userId: user.id },
        });

        if (existingRestaurant) {
            return { error: 'You can only create one restaurant.' };
        }
    }

    const validatedFields = RestaurantSchema.safeParse({
        name: formData.get('name'),
        slug: formData.get('slug'),
        address: formData.get('address'),
        phone: formData.get('phone'),
        description: formData.get('description'),
    });

    if (!validatedFields.success) {
        return { error: 'Invalid fields' };
    }

    const { name, slug, address, phone, description } = validatedFields.data;

    try {
        const existing = await prisma.restaurant.findUnique({ where: { slug } });
        if (existing) return { error: 'Slug already taken' };

        await prisma.restaurant.create({
            data: {
                name,
                slug,
                address,
                phone,
                description,
                userId: user.id,
                isActive: user.role === 'ADMIN', // Admins can create active restaurants immediately
            },
        });
    } catch (error) {
        return { error: 'Failed to create restaurant' };
    }

    revalidatePath('/dashboard');
    redirect('/dashboard');
}

export async function toggleRestaurantStatus(restaurantId: string, isActive: boolean) {
    const session = await auth();
    if (session?.user?.role !== 'ADMIN') {
        return { error: 'Unauthorized' };
    }

    try {
        await prisma.restaurant.update({
            where: { id: restaurantId },
            data: { isActive },
        });
        revalidatePath('/dashboard');
        return { success: true };
    } catch (error) {
        return { error: 'Failed to update status' };
    }
}
