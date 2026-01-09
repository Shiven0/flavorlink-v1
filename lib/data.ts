import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';

export async function getOwnerRestaurant() {
    const session = await auth();
    if (!session?.user?.id) return null;

    const restaurant = await prisma.restaurant.findFirst({
        where: { userId: session.user.id },
    });

    return restaurant;
}

export async function getUserRestaurants() {
    const session = await auth();
    if (!session?.user?.email) return [];

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { restaurants: true },
    });

    return user?.restaurants || [];
}

export async function getAllRestaurants() {
    const session = await auth();
    if (session?.user?.role !== 'ADMIN') return [];

    return await prisma.restaurant.findMany({
        include: {
            user: {
                select: {
                    name: true,
                    email: true,
                }
            }
        },
        orderBy: {
            createdAt: 'desc',
        }
    });
}

export async function getRestaurantBySlug(slug: string) {
    return await prisma.restaurant.findUnique({
        where: { slug },
        include: {
            categories: {
                include: {
                    items: true,
                },
                orderBy: {
                    order: 'asc'
                }
            },
        },
    });
}

export async function getRestaurantById(id: string) {
    return await prisma.restaurant.findUnique({
        where: { id },
        include: {
            categories: {
                include: {
                    items: true,
                },
                orderBy: {
                    order: 'asc'
                }
            },
        },
    });
}
