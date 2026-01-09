import React from 'react';


interface MenuItemProps {
    name: string;
    description: string | null;
    price: string | number;
    themeColor: string;
}

export function MenuItemCard({ name, description, price, themeColor }: MenuItemProps) {
    return (
        <div className="group bg-white rounded-xl p-4 md:p-5 border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300 relative overflow-hidden">
            <div className="flex justify-between items-start gap-4">
                <div className="flex-1 min-w-0"> {/* min-w-0 ensures text truncation works */}
                    <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-bold text-gray-900 text-lg leading-tight tracking-tight group-hover:text-(--theme-color) transition-colors" style={{ '--theme-color': themeColor } as React.CSSProperties}>
                            {name}
                        </h3>
                        <div className="text-lg font-bold text-gray-900 whitespace-nowrap ml-2">
                            ₹{Number(price).toFixed(0)}
                        </div>
                    </div>

                    {description && (
                        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 font-medium opacity-80">
                            {description}
                        </p>
                    )}

                    {/* Optional: Add tags or badges here later */}
                </div>
            </div>

            {/* Texture/Pattern for premium feel on hover */}
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-gray-50/30 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </div>
    );
}
