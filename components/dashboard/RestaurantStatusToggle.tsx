'use client';

import { Switch } from '@/components/ui/switch';
import { toggleRestaurantStatus } from '@/lib/actions/restaurant-actions';
import { useState } from 'react';
import { toast } from 'sonner';

interface RestaurantStatusToggleProps {
    restaurantId: string;
    initialStatus: boolean;
}

export function RestaurantStatusToggle({ restaurantId, initialStatus }: RestaurantStatusToggleProps) {
    const [isActive, setIsActive] = useState(initialStatus);
    const [loading, setLoading] = useState(false);

    const handleToggle = async (checked: boolean) => {
        setLoading(true);
        // Optimistic update
        setIsActive(checked);

        try {
            const result = await toggleRestaurantStatus(restaurantId, checked);
            if (result.error) {
                setIsActive(!checked); // Revert
                toast.error(result.error);
            } else {
                toast.success(`Restaurant ${checked ? 'activated' : 'deactivated'}`);
            }
        } catch (error) {
            setIsActive(!checked); // Revert
            toast.error('Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center space-x-2">
            <Switch
                checked={isActive}
                onCheckedChange={handleToggle}
                disabled={loading}
                className={`${isActive ? 'bg-green-600' : 'bg-gray-200'}`}
            />
            <span className={`text-sm font-medium ${isActive ? 'text-green-600' : 'text-gray-500'}`}>
                {isActive ? 'Active' : 'Inactive'}
            </span>
        </div>
    );
}
