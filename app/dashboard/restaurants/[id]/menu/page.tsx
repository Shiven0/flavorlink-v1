import { getRestaurantById } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AddCategoryForm } from '@/components/dashboard/AddCategoryForm';
import { AddMenuItemForm } from '@/components/dashboard/AddMenuItemForm';
import { DeleteCategoryButton } from '@/components/dashboard/DeleteCategoryButton';
import { DeleteMenuItemButton } from '@/components/dashboard/DeleteMenuItemButton';
import { ToggleItemAvailabilityButton } from '@/components/dashboard/ToggleItemAvailabilityButton';

export default async function MenuPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const restaurant = await getRestaurantById(id);

    if (!restaurant) return <div>Restaurant not found</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Menu Management</h2>
            </div>

            {/* Add Category */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Add Category</CardTitle>
                </CardHeader>
                <CardContent>
                    <AddCategoryForm restaurantId={restaurant.id} />
                </CardContent>
            </Card>

            {/* Categories & Items */}
            <div className="space-y-6">
                {restaurant.categories.map((category) => (
                    <div key={category.id} className="border rounded-lg p-4 bg-white">
                        <div className="flex justify-between items-center mb-4 border-b pb-2">
                            <h3 className="text-xl font-semibold">{category.name}</h3>
                            <DeleteCategoryButton categoryId={category.id} restaurantId={restaurant.id} />
                        </div>

                        {/* Add Item to Category */}
                        <div className="mb-4 p-4 bg-gray-50 rounded-md">
                            <h4 className="text-sm font-medium mb-2">Add Item to {category.name}</h4>
                            <AddMenuItemForm restaurantId={restaurant.id} categoryId={category.id} />
                        </div>

                        {/* Items List */}
                        <div className="space-y-2">
                            {category.items.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-2 border rounded hover:bg-gray-50">
                                    <div>
                                        <div className="font-medium">{item.name}</div>
                                        <div className="text-sm text-gray-500">{item.description}</div>
                                        <div className="text-sm font-bold">${Number(item.price).toFixed(2)}</div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <ToggleItemAvailabilityButton itemId={item.id} isAvailable={item.isAvailable} restaurantId={restaurant.id} />
                                        <DeleteMenuItemButton itemId={item.id} restaurantId={restaurant.id} />
                                    </div>
                                </div>
                            ))}
                            {category.items.length === 0 && <p className="text-sm text-gray-400 italic">No items in this category.</p>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
