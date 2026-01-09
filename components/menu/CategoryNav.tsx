'use client';

import React, { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface Category {
    id: string;
    name: string;
}

interface CategoryNavProps {
    categories: Category[];
    activeCategory: string;
    onCategoryClick: (id: string) => void;
    themeColor: string;
}

export function CategoryNav({ categories, activeCategory, onCategoryClick, themeColor }: CategoryNavProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to active category when it changes
    useEffect(() => {
        if (scrollContainerRef.current) {
            const activeEl = scrollContainerRef.current.querySelector('[data-active="true"]');
            if (activeEl) {
                activeEl.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
            }
        }
    }, [activeCategory]);

    return (
        <div className="w-full">
            <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto px-1 gap-1 no-scrollbar scroll-smooth items-center mask-linear-fade"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {categories.map((category) => {
                    const isActive = activeCategory === category.id;
                    return (
                        <button
                            key={category.id}
                            data-active={isActive}
                            onClick={() => onCategoryClick(category.id)}
                            className={cn(
                                "shrink-0 px-4 py-3 text-sm font-semibold transition-all duration-300 whitespace-nowrap relative",
                                isActive
                                    ? "text-gray-900"
                                    : "text-gray-500 hover:text-gray-700"
                            )}
                        >
                            {category.name}
                            {isActive && (
                                <span
                                    className="absolute bottom-0 left-0 w-full h-0.5 rounded-t-full transition-all duration-300"
                                    style={{ backgroundColor: themeColor }}
                                />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
