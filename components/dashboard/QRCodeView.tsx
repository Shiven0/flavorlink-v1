'use client';

import QRCode from 'react-qr-code';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

export function QRCodeView({ url }: { url: string }) {
    return (
        <div className="flex flex-col items-center space-y-6">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <CardTitle>Menu QR Code</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center space-y-6">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                        <QRCode value={url} size={256} />
                    </div>
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-500">Scan to view menu</p>
                        <p className="text-xs text-gray-400 break-all">{url}</p>
                    </div>
                    <Button onClick={() => window.print()} variant="outline">
                        <Printer className="mr-2 h-4 w-4" /> Print QR Code
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
