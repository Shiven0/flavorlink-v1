import { getRestaurantBySlug } from '@/lib/data';
import { notFound } from 'next/navigation';
import { FeedbackPopup } from '@/components/menu/FeedbackPopup';
import { PublicMenu } from '@/components/menu/PublicMenu';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function PublicMenuPage({ params }: { params: Promise<{ restaurantSlug: string }> }) {
    const { restaurantSlug } = await params;
    const restaurant = await getRestaurantBySlug(restaurantSlug);

    if (!restaurant) {
        notFound();
    }

    if (!restaurant.isActive) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 text-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Temporarily Unavailable</h1>
                    <p className="mt-2 text-gray-600">{restaurant.name} is currently not accepting orders.</p>
                </div>
            </div>
        );
    }

    // Serialize data for Client Component (specifically Decimal types)
    const serializedRestaurant = {
        ...restaurant,
        categories: restaurant.categories.map(category => ({
            ...category,
            items: category.items.map(item => ({
                ...item,
                price: item.price.toString(), // Convert Decimal to string
                // Ensure other potential non-serializable fields are handled if any
            }))
        }))
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <PublicMenu restaurant={serializedRestaurant} />
            {/* <FeedbackPopup restaurantId={restaurant.id} themeColor={restaurant.themeColor} /> */}
        </div>
    );
}
