'use client';

import { createMenuItem } from '@/lib/actions/menu-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { useRef } from 'react';

export function AddMenuItemForm({ restaurantId, categoryId }: { restaurantId: string, categoryId: string }) {
    const formRef = useRef<HTMLFormElement>(null);

    async function action(formData: FormData) {
        const result = await createMenuItem(formData);
        if (result?.error) {
            toast.error(result.error);
        } else {
            toast.success('Menu item added successfully');
            formRef.current?.reset();
        }
    }

    return (
        <form ref={formRef} action={action} className="grid grid-cols-1 md:grid-cols-4 gap-2">
            <input type="hidden" name="restaurantId" value={restaurantId} />
            <input type="hidden" name="categoryId" value={categoryId} />
            <Input name="name" placeholder="Item Name" required />
            <Input name="price" type="number" step="0.01" placeholder="Price" required />
            <Input name="description" placeholder="Description" />
            <Input name="imageUrl" placeholder="Image URL (Optional)" />
            <Button type="submit" size="sm" className="md:col-span-4 mt-2">Add Item</Button>
        </form>
    );
}
