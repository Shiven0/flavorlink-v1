'use client';

import React from 'react';
import { Search, SlidersHorizontal, Grid3X3, List } from 'lucide-react'; // Added layout icons if needed later, kept it simple for now
import { cn } from '@/lib/utils';

interface MenuSearchProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    sortOrder: 'asc' | 'desc' | null;
    onSortChange: (order: 'asc' | 'desc' | null) => void;
    themeColor: string;
}

export function MenuSearch({ searchQuery, onSearchChange, sortOrder, onSortChange, themeColor }: MenuSearchProps) {
    return (
        <div className="flex gap-2 w-full md:w-[320px]">
            <div className="relative flex-1 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4 group-focus-within:text-(--theme-color) transition-colors" style={{ '--theme-color': themeColor } as React.CSSProperties} />
                <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-gray-100/50 border-none rounded-xl text-sm outline-hidden transition-all placeholder:text-gray-400 focus:bg-white focus:ring-1 focus:ring-(--theme-color) focus:shadow-xs"
                    style={{ '--theme-color': themeColor } as React.CSSProperties}
                />
            </div>

            <div className="relative group/sort">
                <button
                    className={cn(
                        "p-2.5 rounded-xl border border-transparent transition-all",
                        sortOrder
                            ? "bg-[var(--theme-color)] text-white shadow-md hover:opacity-90"
                            : "bg-gray-100/50 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                    )}
                    style={sortOrder ? { '--theme-color': themeColor } as React.CSSProperties : {}}
                    aria-label="Filter and Sort"
                >
                    <SlidersHorizontal className="h-5 w-5" />
                </button>

                {/* Sort Dropdown */}
                <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden hidden group-hover/sort:block hover:block z-[60] origin-top-right animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-1">
                        <div className="text-[10px] font-bold text-gray-400 px-3 py-2 uppercase tracking-widest">Sort Price</div>
                        <button
                            onClick={() => onSortChange(sortOrder === 'asc' ? null : 'asc')}
                            className={cn(
                                "w-full text-left px-3 py-2 text-sm rounded-lg transition-colors flex items-center justify-between",
                                sortOrder === 'asc' ? "bg-gray-50 text-gray-900 font-medium" : "text-gray-600 hover:bg-gray-50"
                            )}
                        >
                            <span>Low to High</span>
                            {sortOrder === 'asc' && <span className="text-[10px] ml-2 text-[var(--theme-color)]" style={{ '--theme-color': themeColor } as React.CSSProperties}>●</span>}
                        </button>
                        <button
                            onClick={() => onSortChange(sortOrder === 'desc' ? null : 'desc')}
                            className={cn(
                                "w-full text-left px-3 py-2 text-sm rounded-lg transition-colors flex items-center justify-between",
                                sortOrder === 'desc' ? "bg-gray-50 text-gray-900 font-medium" : "text-gray-600 hover:bg-gray-50"
                            )}
                        >
                            <span>High to Low</span>
                            {sortOrder === 'desc' && <span className="text-[10px] ml-2 text-[var(--theme-color)]" style={{ '--theme-color': themeColor } as React.CSSProperties}>●</span>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
