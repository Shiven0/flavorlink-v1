'use client';

import { toggleItemAvailability } from '@/lib/actions/menu-actions';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

export function ToggleItemAvailabilityButton({ itemId, isAvailable, restaurantId }: { itemId: string, isAvailable: boolean, restaurantId: string }) {
    async function action() {
        const result = await toggleItemAvailability(itemId, !isAvailable, restaurantId);
        if (result?.error) {
            toast.error(result.error);
        } else {
            toast.success(isAvailable ? 'Item marked unavailable' : 'Item marked available');
        }
    }

    return (
        <form action={action}>
            <Button variant="ghost" size="icon" type="submit" title={isAvailable ? "Mark Unavailable" : "Mark Available"}>
                {isAvailable ? <Eye className="text-green-600" /> : <EyeOff className="text-gray-400" />}
            </Button>
        </form>
    );
}
