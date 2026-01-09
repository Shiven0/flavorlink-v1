'use client';

import { useState, useEffect } from 'react';
import { submitFeedback } from '@/lib/actions/feedback-actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X, Star } from 'lucide-react';

export function FeedbackPopup({ restaurantId, themeColor }: { restaurantId: string, themeColor: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [rating, setRating] = useState(0);

    useEffect(() => {
        // Show popup after 10 seconds
        const timer = setTimeout(() => {
            const hasFeedback = localStorage.getItem(`feedback-${restaurantId}`);
            if (!hasFeedback) {
                setIsOpen(true);
            }
        }, 10000);

        return () => clearTimeout(timer);
    }, [restaurantId]);

    async function handleSubmit(formData: FormData) {
        await submitFeedback(formData);
        setSubmitted(true);
        localStorage.setItem(`feedback-${restaurantId}`, 'true');
        setTimeout(() => setIsOpen(false), 2000);
    }

    if (!isOpen) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 w-80 shadow-xl animate-in slide-in-from-bottom-5 fade-in duration-500">
            <Card className="relative border-t-4" style={{ borderColor: themeColor }}>
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                >
                    <X className="h-4 w-4" />
                </button>
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Enjoying your meal?</CardTitle>
                </CardHeader>
                <CardContent>
                    {submitted ? (
                        <div className="text-center text-green-600 py-4">
                            Thank you for your feedback!
                        </div>
                    ) : (
                        <form action={handleSubmit} className="space-y-3">
                            <input type="hidden" name="restaurantId" value={restaurantId} />
                            <input type="hidden" name="rating" value={rating} />

                            <div className="flex justify-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        className={`p-1 transition-colors ${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                                    >
                                        <Star className="h-6 w-6 fill-current" />
                                    </button>
                                ))}
                            </div>

                            <textarea
                                name="comment"
                                placeholder="Leave a comment (optional)"
                                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                rows={3}
                            />

                            <Button type="submit" className="w-full" disabled={rating === 0} style={{ backgroundColor: themeColor }}>
                                Submit Feedback
                            </Button>
                        </form>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
