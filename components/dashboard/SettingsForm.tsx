'use client';

import { updateRestaurantSettings } from '@/lib/actions/settings-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export function SettingsForm({ restaurant }: { restaurant: any }) {
    async function action(formData: FormData) {
        const result = await updateRestaurantSettings(restaurant.id, formData);
        if (result?.error) {
            toast.error(result.error);
        } else {
            toast.success('Settings updated successfully');
        }
    }

    return (
        <form action={action} className="space-y-4">
            <div>
                <label className="mb-2 block text-sm font-medium">Restaurant Name</label>
                <Input name="name" defaultValue={restaurant.name} required />
            </div>
            <div>
                <label className="mb-2 block text-sm font-medium">Description</label>
                <Input name="description" defaultValue={restaurant.description || ''} />
            </div>
            <div>
                <label className="mb-2 block text-sm font-medium">Address</label>
                <Input name="address" defaultValue={restaurant.address || ''} />
            </div>
            <div>
                <label className="mb-2 block text-sm font-medium">Phone</label>
                <Input name="phone" defaultValue={restaurant.phone || ''} />
            </div>
            <div>
                <label className="mb-2 block text-sm font-medium">Theme Color</label>
                <div className="flex items-center gap-2">
                    <Input
                        name="themeColor"
                        type="color"
                        defaultValue={restaurant.themeColor}
                        className="w-12 h-10 p-1 cursor-pointer"
                    />
                    <Input
                        name="themeColorText"
                        defaultValue={restaurant.themeColor}
                        className="w-32"
                        readOnly
                    />
                </div>
            </div>
            <div className="flex items-center gap-2">
                <input
                    type="checkbox"
                    name="isActive"
                    id="isActive"
                    defaultChecked={restaurant.isActive}
                    className="h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <label htmlFor="isActive" className="text-sm font-medium">Restaurant Active (Publicly Visible)</label>
            </div>

            <Button type="submit">Save Changes</Button>
        </form>
    );
}
