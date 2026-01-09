import { getRestaurantById } from '@/lib/data';
import { QRCodeView } from '@/components/dashboard/QRCodeView';

export default async function QRPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const restaurant = await getRestaurantById(id);
    if (!restaurant) return <div>Restaurant not found</div>;

    const menuUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/menu/${restaurant.slug}`;

    return <QRCodeView url={menuUrl} />;
}
