import { getRestaurantById } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SettingsForm } from '@/components/dashboard/SettingsForm';

export default async function SettingsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const restaurant = await getRestaurantById(id);
    if (!restaurant) return <div>Restaurant not found</div>;

    return (
        <div className="max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle>Restaurant Settings</CardTitle>
                </CardHeader>
                <CardContent>
                    <SettingsForm restaurant={restaurant} />
                </CardContent>
            </Card>
        </div>
    );
}
