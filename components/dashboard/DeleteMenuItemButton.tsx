'use client';

import { deleteMenuItem } from '@/lib/actions/menu-actions';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export function DeleteMenuItemButton({ itemId, restaurantId }: { itemId: string, restaurantId: string }) {
    async function action() {
        const result = await deleteMenuItem(itemId, restaurantId);
        if (result?.error) {
            toast.error(result.error);
        } else {
            toast.success('Item deleted');
        }
    }

    return (
        <form action={action}>
            <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700 hover:bg-red-50" type="submit">
                <Trash2 className="h-4 w-4" />
            </Button>
        </form>
    );
}
