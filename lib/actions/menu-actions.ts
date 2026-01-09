'use server';

import { prisma } from '@/lib/db';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const CategorySchema = z.object({
    name: z.string().min(1),
    restaurantId: z.string(),
});

const MenuItemSchema = z.object({
    name: z.string().min(1),
    price: z.coerce.number().min(0),
    description: z.string().optional(),
    categoryId: z.string(),
    restaurantId: z.string(),
    imageUrl: z.string().optional(),
});

export async function createCategory(formData: FormData) {
    const name = formData.get('name') as string;
    const restaurantId = formData.get('restaurantId') as string;

    if (!name || !restaurantId) return { error: 'Invalid data' };

    try {
        await prisma.category.create({
            data: { name, restaurantId },
        });
        revalidatePath(`/dashboard/restaurants/${restaurantId}/menu`);
        return { success: true };
    } catch (error) {
        return { error: 'Failed to create category' };
    }
}

export async function deleteCategory(categoryId: string, restaurantId: string) {
    try {
        await prisma.category.delete({ where: { id: categoryId } });
        revalidatePath(`/dashboard/restaurants/${restaurantId}/menu`);
        return { success: true };
    } catch (error) {
        return { error: 'Failed to delete category' };
    }
}

export async function createMenuItem(formData: FormData) {
    const validated = MenuItemSchema.safeParse({
        name: formData.get('name'),
        price: formData.get('price'),
        description: formData.get('description'),
        categoryId: formData.get('categoryId'),
        restaurantId: formData.get('restaurantId'),
        imageUrl: formData.get('imageUrl'),
    });

    if (!validated.success) return { error: 'Invalid fields' };
    const { name, price, description, categoryId, restaurantId, imageUrl } = validated.data;

    try {
        await prisma.menuItem.create({
            data: { name, price, description, categoryId, restaurantId, imageUrl },
        });
        revalidatePath(`/dashboard/restaurants/${restaurantId}/menu`);
        return { success: true };
    } catch (error) {
        console.error('Create Menu Item Error:', error);
        return { error: 'Failed to create item' };
    }
}

export async function toggleItemAvailability(itemId: string, isAvailable: boolean, restaurantId: string) {
    try {
        await prisma.menuItem.update({
            where: { id: itemId },
            data: { isAvailable },
        });
        revalidatePath(`/dashboard/restaurants/${restaurantId}/menu`);
        return { success: true };
    } catch (error) {
        return { error: 'Failed to update item' };
    }
}

export async function deleteMenuItem(itemId: string, restaurantId: string) {
    try {
        await prisma.menuItem.delete({ where: { id: itemId } });
        revalidatePath(`/dashboard/restaurants/${restaurantId}/menu`);
        return { success: true };
    } catch (error) {
        return { error: 'Failed to delete item' };
    }
}
