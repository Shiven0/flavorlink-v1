'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/actions/auth-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function LoginPage() {
    const [errorMessage, dispatch] = useActionState(authenticate, undefined);

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-center text-2xl text-orange-600">Flavorlink Login</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={dispatch} className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium">Email</label>
                            <Input name="email" type="email" required placeholder="user@example.com" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Password</label>
                            <Input name="password" type="password" required minLength={6} />
                        </div>
                        {errorMessage && (
                            <div className="text-sm text-red-500">{errorMessage}</div>
                        )}
                        <Button type="submit" className="w-full">
                            Log in
                        </Button>
                    </form>
                    <div className="mt-4 text-center text-sm">
                        Don't have an account?{' '}
                        <Link href="/auth/register" className="text-orange-600 hover:underline">
                            Register
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
