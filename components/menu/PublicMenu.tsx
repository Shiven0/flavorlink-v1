'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Phone, ArrowUp, UtensilsCrossed, Star, Plus, Info } from 'lucide-react';

// --- Types ---
interface MenuItem {
    id: string;
    name: string;
    description: string | null;
    price: any;
    imageUrl: string | null;
    isAvailable: boolean;
    categoryId: string;
}

interface Category {
    id: string;
    name: string;
    items: MenuItem[];
}

interface Restaurant {
    id: string;
    name: string;
    description: string | null;
    address: string | null;
    phone: string | null;
    themeColor: string;
    categories: Category[];
}

interface PublicMenuProps {
    restaurant: Restaurant;
}

const formatPrice = (price: any) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(Number(price));
};

export function PublicMenu({ restaurant }: PublicMenuProps) {
    const [activeCategory, setActiveCategory] = useState<string>(restaurant.categories[0]?.id || '');
    const [searchQuery, setSearchQuery] = useState('');
    const [scrolled, setScrolled] = useState(false);

    const navRef = useRef<HTMLDivElement>(null);

    // Initial Active Category
    useEffect(() => {
        if (restaurant.categories.length > 0 && !activeCategory) {
            setActiveCategory(restaurant.categories[0].id);
        }
    }, [restaurant.categories, activeCategory]);

    // Handle Scroll Effects
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);

            const headerOffset = 180;
            let currentId = activeCategory;

            for (const category of filteredCategories) {
                const element = document.getElementById(category.id);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= headerOffset + 50 && rect.bottom >= headerOffset) {
                        currentId = category.id;
                    }
                }
            }
            if (currentId !== activeCategory) {
                setActiveCategory(currentId);
                const navBtn = document.getElementById(`nav-btn-${currentId}`);
                if (navBtn && navRef.current) {
                    const scrollLeft = navBtn.offsetLeft - (navRef.current.offsetWidth / 2) + (navBtn.offsetWidth / 2);
                    navRef.current.scrollTo({ left: scrollLeft, behavior: 'smooth' });
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [activeCategory]);

    // Filter Logic
    const filteredCategories = restaurant.categories.map(category => {
        let items = category.items.filter(item => item.isAvailable);
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            items = items.filter(item =>
                item.name.toLowerCase().includes(query) ||
                (item.description && item.description.toLowerCase().includes(query))
            );
        }
        return { ...category, items };
    }).filter(category => category.items.length > 0);

    const scrollToCategory = (id: string) => {
        setActiveCategory(id);
        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 160;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    };

    // Dynamic Styles for Color Safety
    const dynamicStyles = {
        '--brand': restaurant.themeColor,
        // Brand Light: A very soft tint for backgrounds (safe for text)
        '--brand-light': `color-mix(in srgb, ${restaurant.themeColor}, white 90%)`,
        // Brand Dark: A darker version for text visibility
        '--brand-dark': `color-mix(in srgb, ${restaurant.themeColor}, black 60%)`,
    } as React.CSSProperties;

    return (
        <div
            className="min-h-screen bg-gray-50 text-slate-800 font-sans selection:bg-[var(--brand)] selection:text-white"
            style={dynamicStyles}
        >

            {/* --- 1. HERO SECTION (Filled & Premium) --- */}
            <header className="relative w-full overflow-hidden rounded-b-[2.5rem] shadow-xl z-10">
                {/* Background Gradient */}
                <div
                    className="absolute inset-0 bg-gradient-to-br from-[var(--brand)] to-[var(--brand-dark)]"
                />

                {/* Texture Overlays */}
                <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                <div className="relative max-w-3xl mx-auto text-center space-y-4 pt-12 pb-10 px-6 text-white">
                    {/* Brand Name */}
                    <div className="inline-block animate-in slide-in-from-bottom-4 duration-700">
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight drop-shadow-lg font-serif">
                            {restaurant.name}
                        </h1>
                    </div>

                    {/* Description */}
                    {restaurant.description && (
                        <p className="text-white/90 text-sm md:text-base max-w-lg mx-auto leading-relaxed font-medium opacity-95 text-shadow-sm">
                            {restaurant.description}
                        </p>
                    )}

                    {/* Info Pills (Glassmorphism) */}
                    <div className="flex flex-wrap justify-center gap-3 pt-3">
                        {restaurant.address && (
                            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-xs font-bold border border-white/20 shadow-sm">
                                <MapPin className="w-3.5 h-3.5 text-white" />
                                {restaurant.address}
                            </div>
                        )}
                        {restaurant.phone && (
                            <a href={`tel:${restaurant.phone}`} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-xs font-bold border border-white/20 shadow-sm active:scale-95 transition-transform">
                                <Phone className="w-3.5 h-3.5 text-white" />
                                {restaurant.phone}
                            </a>
                        )}
                    </div>
                </div>
            </header>

            {/* --- 2. STICKY NAV & SEARCH --- */}
            <div className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}>
                <div className="max-w-3xl mx-auto">

                    {/* Search Bar Area */}
                    <div className="px-4 py-3">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-4 w-4 text-gray-400 group-focus-within:text-[var(--brand-dark)] transition-colors" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-4 py-2.5 bg-gray-100 border-transparent rounded-lg text-sm font-medium text-slate-900 placeholder-gray-400 focus:bg-white focus:border-[var(--brand-dark)] focus:ring-1 focus:ring-[var(--brand-dark)] transition-all outline-none"
                                placeholder="Search menu..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Category Tabs (Clean Underline Style) */}
                    <div
                        ref={navRef}
                        className="flex overflow-x-auto gap-6 px-4 pb-0 no-scrollbar [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
                    >
                        {filteredCategories.map((category) => (
                            <button
                                key={category.id}
                                id={`nav-btn-${category.id}`}
                                onClick={() => scrollToCategory(category.id)}
                                className={`
                                    whitespace-nowrap pb-3 text-sm font-bold border-b-[3px] transition-all duration-300 px-2
                                    ${activeCategory === category.id
                                        ? 'border-[var(--brand)] text-[var(--brand-dark)]'
                                        : 'border-transparent text-slate-400 hover:text-slate-600'
                                    }
                                `}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- 3. MENU CONTENT --- */}
            <main className="max-w-3xl mx-auto px-4 py-8 pb-32 space-y-10">
                {filteredCategories.length === 0 ? (
                    <div className="text-center py-20">
                        <UtensilsCrossed className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-slate-700">No items found</h3>
                        <p className="text-slate-400 text-sm">Try searching for something else</p>
                    </div>
                ) : (
                    filteredCategories.map((category) => (
                        <section key={category.id} id={category.id} className="scroll-mt-48">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                                    {category.name}
                                </h2>
                                <span className="text-xs font-bold bg-white border border-gray-200 text-slate-500 px-2 py-1 rounded-md shadow-sm">
                                    {category.items.length} items
                                </span>
                            </div>

                            <div className="grid gap-4">
                                {category.items.map((item) => (
                                    <ModernMenuItem
                                        key={item.id}
                                        item={item}
                                    />
                                ))}
                            </div>
                        </section>
                    ))
                )}
            </main>

            {/* Back to Top */}
            {scrolled && (
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="fixed bottom-6 right-6 p-3 rounded-full bg-slate-900 text-white shadow-xl hover:scale-110 active:scale-95 transition-transform z-50 border border-slate-700"
                    aria-label="Scroll to top"
                >
                    <ArrowUp className="w-5 h-5" />
                </button>
            )}
        </div>
    );
}

// --- ITEM COMPONENT (Clean List View with Hover Lift) ---
function ModernMenuItem({ item }: { item: MenuItem }) {
    const isBestseller = Math.random() > 0.8;
    const isVeg = Math.random() > 0.5;

    return (
        <div className="group bg-white rounded-xl p-4 border border-gray-100 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.1)] hover:border-[var(--brand)] transition-all duration-300 relative">
            <div className="flex gap-4">

                {/* Left Side: Info */}
                <div className="flex-1 flex flex-col min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                        {/* Veg/Non-Veg Icon - Clean Square */}
                        <div className={`shrink-0 w-4 h-4 border ${isVeg ? 'border-green-600' : 'border-red-600'} rounded-[3px] flex items-center justify-center p-[2px]`}>
                            <div className={`w-full h-full rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                        </div>

                        {isBestseller && (
                            <span className="shrink-0 flex items-center gap-0.5 text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100 uppercase tracking-wide">
                                <Star className="w-2.5 h-2.5 fill-amber-600" /> Bestseller
                            </span>
                        )}
                    </div>

                    <h3 className="text-base md:text-lg font-bold text-slate-900 leading-tight mb-1 group-hover:text-[var(--brand-dark)] transition-colors">
                        {item.name}
                    </h3>

                    <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed mb-3">
                        {item.description || "Freshly prepared with quality ingredients."}
                    </p>

                    <div className="mt-auto flex items-center justify-between">
                        <span className="text-lg font-extrabold text-slate-900">
                            {formatPrice(item.price)}
                        </span>

                        {/* Mobile: Text Only Button if no image */}
                        {!item.imageUrl && (
                            <button className="px-5 py-2 bg-gray-50 text-[var(--brand-dark)] text-xs font-bold uppercase rounded-lg hover:bg-[var(--brand)] hover:text-white transition-colors border border-gray-200">
                                Add
                            </button>
                        )}
                    </div>
                </div>

                {/* Right Side: Image & Button */}
                {item.imageUrl && (
                    <div className="relative shrink-0 w-28 h-28 md:w-32 md:h-32">
                        <div className="w-full h-full rounded-lg overflow-hidden bg-gray-100 border border-gray-100">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* Floating Add Button - High Contrast */}
                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[85%] shadow-lg">
                            <button
                                className="w-full bg-white text-[var(--brand-dark)] font-extrabold text-xs py-2 rounded-lg border border-gray-100 hover:bg-[var(--brand)] hover:text-white hover:border-[var(--brand)] active:scale-95 transition-all duration-200 uppercase tracking-wide flex items-center justify-center gap-1"
                            >
                                Add <Plus className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}