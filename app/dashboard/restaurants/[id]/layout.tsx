import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default async function RestaurantLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return (
        <div className="space-y-6">
            <div className="flex items-center space-x-4 border-b pb-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="sm">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                </Link>
                <div className="flex space-x-2">
                    <Link href={`/dashboard/restaurants/${id}/menu`}>
                        <Button variant="ghost">Menu</Button>
                    </Link>
                    <Link href={`/dashboard/restaurants/${id}/settings`}>
                        <Button variant="ghost">Settings</Button>
                    </Link>
                    <Link href={`/dashboard/restaurants/${id}/qr`}>
                        <Button variant="ghost">QR Code</Button>
                    </Link>
                </div>
            </div>
            {children}
        </div>
    );
}
