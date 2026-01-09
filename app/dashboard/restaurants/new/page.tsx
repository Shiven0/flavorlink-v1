'use client';

import { createRestaurant } from '@/lib/actions/restaurant-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';

export default function NewRestaurantPage() {
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(formData: FormData) {
        const result = await createRestaurant(formData);
        if (result?.error) {
            setError(result.error);
        }
    }

    return (
        <div className="flex justify-center">
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <CardTitle>Create New Restaurant</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={handleSubmit} className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium">Restaurant Name</label>
                            <Input name="name" required placeholder="My Awesome Burger Joint" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">URL Slug</label>
                            <Input name="slug" required placeholder="my-awesome-burger-joint" />
                            <p className="text-xs text-gray-500 mt-1">This will be used for your public menu URL.</p>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Address</label>
                            <Input name="address" placeholder="123 Food St, City" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Phone</label>
                            <Input name="phone" placeholder="+1 234 567 890" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Description</label>
                            <Input name="description" placeholder="Best burgers in town!" />
                        </div>
                        {error && (
                            <div className="text-sm text-red-500">{error}</div>
                        )}
                        <Button type="submit" className="w-full">
                            Create Restaurant
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
