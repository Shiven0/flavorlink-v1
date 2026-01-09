'use client';

import { registerUser } from '@/lib/actions/auth-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    async function handleSubmit(formData: FormData) {
        const result = await registerUser(formData);
        if (result.error) {
            setError(result.error);
        } else {
            router.push('/auth/login');
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-center text-2xl text-orange-600">Join Flavorlink</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={handleSubmit} className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium">Name</label>
                            <Input name="name" type="text" required placeholder="John Doe" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Email</label>
                            <Input name="email" type="email" required placeholder="user@example.com" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Password</label>
                            <Input name="password" type="password" required minLength={6} />
                        </div>
                        {error && (
                            <div className="text-sm text-red-500">{error}</div>
                        )}
                        <Button type="submit" className="w-full">
                            Sign Up
                        </Button>
                    </form>
                    <div className="mt-4 text-center text-sm">
                        Already have an account?{' '}
                        <Link href="/auth/login" className="text-orange-600 hover:underline">
                            Log in
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
