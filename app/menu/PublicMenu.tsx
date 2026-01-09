'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ShoppingBag, X, Plus, Minus, ChevronRight,
  Star, Clock, MapPin, Leaf, Flame, Wheat, Info, ArrowLeft
} from 'lucide-react';

// --- TYPES ---
interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  price: string;
  image: string | null;
  isVegetarian: boolean;
  isGlutenFree: boolean;
  isSpicy: boolean;
}

interface Category {
  id: string;
  name: string;
  items: MenuItem[];
}

interface Restaurant {
  id: string;
  name: string;
  coverImage: string | null;
  logo: string | null;
  description: string | null;
  address: string | null;
  themeColor: string | null;
  currency: string;
  categories: Category[];
}

export function PublicMenu({ restaurant }: { restaurant: Restaurant }) {
  // --- STATE ---
  const [activeCategory, setActiveCategory] = useState<string>(restaurant.categories[0]?.id || '');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);

  // Refs for scrolling
  const categoryRefs = useRef<{ [key: string]: HTMLElement | null }>({});
  const navRef = useRef<HTMLDivElement>(null);

  // --- EFFECTS ---

  // 1. Handle Scroll (Sticky Header Style + Scroll Spy)
  useEffect(() => {
    const handleScroll = () => {
      // Toggle sticky style
      setIsScrolled(window.scrollY > 200);

      // Scroll Spy Logic: Find which category is currently in view
      const scrollPosition = window.scrollY + 180; // Offset for header height

      // Find the category that is currently active based on scroll position
      let currentId = activeCategory;
      for (const cat of restaurant.categories) {
        const element = categoryRefs.current[cat.id];
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentId = cat.id;
            break;
          }
        }
      }
      if (currentId !== activeCategory) setActiveCategory(currentId);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCategory, restaurant.categories]);

  // --- ACTIONS ---

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const element = categoryRefs.current[catId];
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 160; // Offset for sticky header
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const addToCart = (item: MenuItem, qty: number) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(i => i.item.id === item.id);
      if (existingIndex > -1) {
        const newCart = [...prev];
        newCart[existingIndex].quantity += qty;
        return newCart;
      }
      return [...prev, { item, quantity: qty }];
    });
    setSelectedItem(null); // Close modal
  };

  // Filter Logic
  const filteredCategories = useMemo(() => {
    return restaurant.categories.map(cat => ({
      ...cat,
      items: cat.items.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesVeg = isVegOnly ? item.isVegetarian : true;
        return matchesSearch && matchesVeg;
      })
    })).filter(cat => cat.items.length > 0);
  }, [restaurant.categories, searchQuery, isVegOnly]);

  const cartTotal = cart.reduce((acc, curr) => acc + (parseFloat(curr.item.price) * curr.quantity), 0);
  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  // --- RENDER ---
  return (
    <div className="min-h-screen bg-gray-50/50 pb-32 font-sans text-slate-900 selection:bg-orange-100 selection:text-orange-900">

      {/* 1. HERO SECTION (Parallax feel) */}
      <header className="relative h-[35vh] min-h-[280px] w-full bg-gray-900 overflow-hidden">
        {restaurant.coverImage ? (
          <Image src={restaurant.coverImage} alt="Cover" fill className="object-cover opacity-90" priority />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 z-10">
          <div className="container mx-auto max-w-4xl flex items-end gap-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white p-1 shadow-2xl shadow-black/20 overflow-hidden flex-shrink-0"
            >
              {restaurant.logo ? (
                <Image src={restaurant.logo} alt="Logo" width={96} height={96} className="w-full h-full object-contain rounded-xl" />
              ) : (
                <div className="w-full h-full bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-3xl rounded-xl">
                  {restaurant.name.charAt(0)}
                </div>
              )}
            </motion.div>
            <div className="mb-1 text-white">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-3xl md:text-4xl font-extrabold tracking-tight"
              >
                {restaurant.name}
              </motion.h1>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-4 text-sm font-medium text-gray-200 mt-2"
              >
                <span className="flex items-center gap-1"><Star size={14} className="text-yellow-400 fill-yellow-400" /> 4.8</span>
                <span className="w-1 h-1 rounded-full bg-gray-400" />
                <span className="flex items-center gap-1"><Clock size={14} /> 20 min</span>
                <span className="w-1 h-1 rounded-full bg-gray-400" />
                <span className="opacity-80 truncate max-w-[150px]">{restaurant.address || 'Good Food'}</span>
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. STICKY NAV & FILTERS */}
      <div
        ref={navRef}
        className={`sticky top-0 z-40 transition-all duration-300 border-b border-transparent ${isScrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm border-gray-200/50' : 'bg-white'}`}
      >
        <div className="container mx-auto max-w-4xl">
          <div className="px-4 py-3 flex gap-3 items-center">
            {/* Search */}
            <div className="relative flex-1 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-orange-500 transition-colors" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm border-none focus:ring-2 focus:ring-orange-500/20 focus:bg-white transition-all"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 p-1">
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Veg Filter */}
            <button
              onClick={() => setIsVegOnly(!isVegOnly)}
              className={`flex-shrink-0 px-3 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${isVegOnly ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100'}`}
            >
              <Leaf size={12} className={isVegOnly ? "fill-green-700" : ""} />
              VEG
            </button>
          </div>

          {/* Categories Scroll */}
          <div className="flex gap-2 px-4 pb-3 overflow-x-auto no-scrollbar scroll-smooth">
            {filteredCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${activeCategory === cat.id
                  ? 'bg-gray-900 text-white shadow-lg shadow-gray-900/20'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. MENU ITEMS */}
      <main className="container mx-auto max-w-4xl p-4 md:p-6 space-y-8">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-20 flex flex-col items-center opacity-50">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4"><Search /></div>
            <p>No items found.</p>
          </div>
        ) : (
          filteredCategories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              ref={(el) => { categoryRefs.current[category.id] = el }} // Assign Ref
              className="scroll-mt-40"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                {category.name}
                <div className="h-px flex-1 bg-gray-100"></div>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.items.map((item) => (
                  <motion.div
                    key={item.id}
                    layoutId={`card-${item.id}`}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedItem(item)}
                    className="group bg-white p-3 rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-lg hover:border-orange-100 transition-all cursor-pointer flex gap-4 overflow-hidden"
                  >
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className={`w-2 h-2 rounded-full ${item.isVegetarian ? 'bg-green-500' : 'bg-red-500'}`} />
                          {item.isSpicy && <Flame size={12} className="text-orange-500" />}
                          <h3 className="font-bold text-gray-900">{item.name}</h3>
                        </div>
                        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                          {item.description || "Freshly prepared for you."}
                        </p>
                      </div>
                      <div className="font-bold text-gray-900 mt-3">
                        {item.price} </div>
                    </div>

                    <div className="relative w-28 h-28 shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                      {item.image ? (
                        <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                          <ShoppingBag size={20} />
                        </div>
                      )}
                      <div className="absolute bottom-2 right-2 w-8 h-8 bg-white text-orange-600 rounded-full flex items-center justify-center shadow-md font-bold text-lg">
                        <Plus size={16} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          ))
        )}
      </main>

      {/* 4. ITEM DETAILS MODAL (Bottom Sheet) */}
      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-[2rem] md:rounded-2xl md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-1/2 md:-translate-x-1/2 md:w-[480px] md:max-h-[85vh] overflow-hidden shadow-2xl"
            >
              {/* Image */}
              <div className="relative h-64 w-full bg-gray-100">
                {selectedItem.image ? (
                  <Image src={selectedItem.image} alt={selectedItem.name} fill className="object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-orange-50 text-orange-200">
                    <ShoppingBag size={64} />
                  </div>
                )}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full text-gray-900 shadow-sm hover:bg-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 overflow-y-auto max-h-[50vh]">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-2xl font-bold text-gray-900 leading-tight">{selectedItem.name}</h3>
                  <div className="font-bold text-xl text-orange-600">
                    {parseFloat(selectedItem.price).toLocaleString('en-US', { style: 'currency', currency: restaurant.currency })}
                  </div>
                </div>

                <div className="flex gap-2 mb-4">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${selectedItem.isVegetarian ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {selectedItem.isVegetarian ? 'Vegetarian' : 'Non-Veg'}
                  </span>
                  {selectedItem.isSpicy && <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-[10px] font-bold uppercase flex items-center gap-1"><Flame size={10} /> Spicy</span>}
                  {selectedItem.isGlutenFree && <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-[10px] font-bold uppercase flex items-center gap-1"><Wheat size={10} /> GF</span>}
                </div>

                <p className="text-gray-600 leading-relaxed text-sm mb-8">
                  {selectedItem.description || "A chef's special, prepared with fresh ingredients and passion."}
                </p>

                <button
                  onClick={() => addToCart(selectedItem, 1)}
                  className="w-full py-4 bg-gray-900 text-white font-bold text-lg rounded-xl flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-xl"
                >
                  Add to Order
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 5. FLOATING CART BAR */}
      <AnimatePresence>
        {cart.length > 0 && !selectedItem && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-4 right-4 z-40 md:left-1/2 md:-translate-x-1/2 md:w-[500px]"
          >
            <button className="w-full bg-orange-600 text-white p-4 rounded-2xl shadow-2xl shadow-orange-600/30 flex items-center justify-between group hover:bg-orange-700 transition-all">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white backdrop-blur-md">
                  {cartCount}
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[10px] uppercase font-bold text-orange-100 tracking-wider">Total</span>
                  <span className="font-bold text-lg leading-none">
                    {cartTotal.toLocaleString('en-US', { style: 'currency', currency: restaurant.currency })}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 font-bold text-sm">
                View Cart <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}