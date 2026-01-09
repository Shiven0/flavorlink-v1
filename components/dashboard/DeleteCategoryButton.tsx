'use client';

import { deleteCategory } from '@/lib/actions/menu-actions';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export function DeleteCategoryButton({ categoryId, restaurantId }: { categoryId: string, restaurantId: string }) {
    async function action() {
        const result = await deleteCategory(categoryId, restaurantId);
        if (result?.error) {
            toast.error(result.error);
        } else {
            toast.success('Category deleted');
        }
    }

    return (
        <form action={action}>
            <Button variant="destructive" size="sm" type="submit">
                <Trash2 className="h-4 w-4" />
            </Button>
        </form>
    );
}
