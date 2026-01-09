'use client';

import { createCategory } from '@/lib/actions/menu-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { useRef } from 'react';

export function AddCategoryForm({ restaurantId }: { restaurantId: string }) {
    const formRef = useRef<HTMLFormElement>(null);

    async function action(formData: FormData) {
        const result = await createCategory(formData);
        if (result?.error) {
            toast.error(result.error);
        } else {
            toast.success('Category added successfully');
            formRef.current?.reset();
        }
    }

    return (
        <form ref={formRef} action={action} className="flex gap-4">
            <input type="hidden" name="restaurantId" value={restaurantId} />
            <Input name="name" placeholder="Category Name (e.g. Starters)" required className="max-w-md" />
            <Button type="submit">Add Category</Button>
        </form>
    );
}
