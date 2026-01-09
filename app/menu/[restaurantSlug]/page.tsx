'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, X, ChevronRight, Star, Clock, MapPin, 
  Leaf, Flame, Wheat, ShoppingBag 
} from 'lucide-react';

// --- TYPES ---
export interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  price: string;
  image: string | null;
  isVegetarian: boolean;
  isGlutenFree: boolean;
  isSpicy: boolean;
}

export interface Category {
  id: string;
  name: string;
  items: MenuItem[];
}

export interface RestaurantData {
  id: string;
  name: string;
  coverImage: string | null;
  logo: string | null;
  description: string | null;
  address: string | null;
  currency: string;
  categories: Category[];
}

// --- MAIN COMPONENT ---
export default function PublicMenu({ restaurant = MOCK_RESTAURANT_DATA }: { restaurant?: RestaurantData }) {
  // --- STATE ---
  const [activeCategory, setActiveCategory] = useState<string>(restaurant.categories[0]?.id || '');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Refs
  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const navRef = useRef<HTMLDivElement>(null);

  // --- SCROLL HANDLING ---
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 150);
      const scrollPosition = window.scrollY + 180; 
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
      const y = element.getBoundingClientRect().top + window.scrollY - 160; 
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
    setSelectedItem(null); 
  };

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
  const formatPrice = (price: string) => parseFloat(price).toLocaleString('en-US', { style: 'currency', currency: restaurant.currency });

  // --- RENDER ---
  return (
    <div className="min-h-screen bg-black pb-32 font-sans text-white selection:bg-orange-600 selection:text-white relative">
      
      {/* 1. HERO HEADER */}
      <header className="relative h-[35vh] min-h-[300px] w-full overflow-hidden">
        {restaurant.coverImage ? (
           <Image src={restaurant.coverImage} alt="Cover" fill className="object-cover opacity-60" priority />
        ) : (
           <div className="absolute inset-0 bg-neutral-900" />
        )}
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 z-10">
           <div className="container mx-auto max-w-4xl flex items-end gap-6">
              {/* Logo Box */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-24 h-24 rounded-none bg-black border border-white/20 p-2 shadow-2xl flex-shrink-0"
              >
                {restaurant.logo ? (
                  <Image src={restaurant.logo} alt="Logo" width={96} height={96} className="w-full h-full object-contain" />
                ) : (
                  <div className="w-full h-full bg-orange-600 flex items-center justify-center font-bold text-4xl text-white">
                    {restaurant.name.charAt(0)}
                  </div>
                )}
              </motion.div>
              
              <div className="mb-2">
                 <motion.h1 
                   initial={{ y: 20, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase"
                 >
                   {restaurant.name}
                 </motion.h1>
                 <motion.div 
                   initial={{ y: 20, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.1 }}
                   className="flex items-center gap-4 text-sm font-medium text-gray-300 mt-2"
                 >
                    <span className="flex items-center gap-1 text-orange-500"><Star size={14} className="fill-orange-500" /> 4.9</span>
                    <span className="w-px h-3 bg-gray-600" />
                    <span className="flex items-center gap-1"><Clock size={14} /> 25 min</span>
                    <span className="w-px h-3 bg-gray-600" />
                    <span>{restaurant.address}</span>
                 </motion.div>
              </div>
           </div>
        </div>
      </header>

      {/* 2. STICKY NAV & FILTERS (Black Glass) */}
      <div 
        ref={navRef}
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${isScrolled ? 'bg-black/90 backdrop-blur-md border-white/10' : 'bg-black border-transparent'}`}
      >
        <div className="container mx-auto max-w-4xl">
           <div className="px-4 py-4 flex gap-3 items-center">
             {/* Search Bar */}
             <div className="relative flex-1 group">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 group-focus-within:text-orange-500 transition-colors" />
               <input 
                 type="text" 
                 placeholder="Search menu..." 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full pl-10 pr-4 py-3 bg-neutral-900 border border-white/5 rounded-lg text-sm focus:border-orange-600 focus:ring-1 focus:ring-orange-600 text-white placeholder:text-neutral-600 transition-all"
               />
               {searchQuery && (
                 <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                   <X size={14} />
                 </button>
               )}
             </div>
             
             {/* Veg Toggle */}
             <button 
               onClick={() => setIsVegOnly(!isVegOnly)}
               className={`flex-shrink-0 px-4 py-3 rounded-lg border text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${isVegOnly ? 'bg-white text-black border-white' : 'bg-black border-white/20 text-gray-400 hover:border-white hover:text-white'}`}
             >
               <Leaf size={12} className={isVegOnly ? "fill-black" : ""} />
               VEG
             </button>
           </div>

           {/* Categories */}
           <div className="flex gap-2 px-4 pb-4 overflow-x-auto no-scrollbar scroll-smooth">
             {filteredCategories.map((cat) => (
               <button
                 key={cat.id}
                 onClick={() => scrollToCategory(cat.id)}
                 className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap border ${
                   activeCategory === cat.id 
                     ? 'bg-orange-600 border-orange-600 text-white' 
                     : 'bg-transparent border-white/10 text-gray-400 hover:border-white/40 hover:text-white'
                 }`}
               >
                 {cat.name}
               </button>
             ))}
           </div>
        </div>
      </div>

      {/* 3. MENU GRID */}
      <main className="container mx-auto max-w-4xl p-4 md:p-6 space-y-12 relative z-10">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-32 flex flex-col items-center opacity-40">
             <Search className="w-12 h-12 mb-4 text-gray-600" />
             <p className="text-gray-500 text-lg">No matches found.</p>
          </div>
        ) : (
          filteredCategories.map((category) => (
            <section 
              key={category.id} 
              id={category.id}
              ref={(el) => { categoryRefs.current[category.id] = el }} 
              className="scroll-mt-44"
            >
              <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-tight flex items-center gap-4">
                {category.name}
                <div className="h-px flex-1 bg-white/10"></div>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.items.map((item) => (
                  <motion.div 
                    key={item.id}
                    layoutId={`card-${item.id}`}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedItem(item)}
                    className="group relative bg-neutral-900 border border-white/5 p-4 rounded-xl hover:border-orange-600/50 transition-all cursor-pointer flex gap-4 overflow-hidden"
                  >
                     {/* Text */}
                     <div className="flex-1 flex flex-col justify-between z-10">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                             <div className={`w-1.5 h-1.5 rounded-full ${item.isVegetarian ? 'bg-green-500' : 'bg-red-600'}`} />
                             <h3 className="font-bold text-lg text-white group-hover:text-orange-500 transition-colors">{item.name}</h3>
                          </div>
                          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed font-light">
                            {item.description || "Freshly prepared for you."}
                          </p>
                        </div>
                        <div className="font-bold text-white mt-4 text-base">
                           {formatPrice(item.price)}
                        </div>
                     </div>
                     
                     {/* Image */}
                     <div className="relative w-28 h-28 flex-shrink-0 bg-black rounded-lg overflow-hidden border border-white/5">
                        {item.image ? (
                           <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
                        ) : (
                           <div className="w-full h-full flex items-center justify-center text-neutral-800">
                             <ShoppingBag size={24} />
                           </div>
                        )}
                     </div>
                  </motion.div>
                ))}
              </div>
            </section>
          ))
        )}
      </main>

      {/* 4. DETAILS MODAL (Bottom Sheet) */}
      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a] border-t border-white/10 rounded-t-[2rem] md:rounded-2xl md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-1/2 md:-translate-x-1/2 md:w-[480px] md:max-h-[85vh] overflow-hidden shadow-2xl"
            >
              {/* Image Header */}
              <div className="relative h-72 w-full bg-black">
                {selectedItem.image ? (
                   <Image src={selectedItem.image} alt={selectedItem.name} fill className="object-cover opacity-100" />
                ) : (
                   <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-neutral-700">
                      <ShoppingBag size={64} />
                   </div>
                )}
                {/* Gradient fade */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 bg-black/60 p-2 rounded-full text-white hover:bg-orange-600 transition-colors border border-white/10"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 -mt-12 relative z-10">
                 <div className="flex items-start justify-between mb-4">
                    <h3 className="text-3xl font-black text-white leading-none uppercase">{selectedItem.name}</h3>
                    <div className="font-bold text-2xl text-orange-500">
                       {formatPrice(selectedItem.price)}
                    </div>
                 </div>
                 
                 {/* Badges */}
                 <div className="flex gap-2 mb-6">
                    <span className={`px-2 py-1 border rounded text-[10px] font-bold uppercase tracking-widest ${selectedItem.isVegetarian ? 'border-green-800 text-green-500' : 'border-red-800 text-red-500'}`}>
                      {selectedItem.isVegetarian ? 'Vegetarian' : 'Non-Veg'}
                    </span>
                    {selectedItem.isSpicy && <span className="px-2 py-1 border border-orange-800 text-orange-500 rounded text-[10px] font-bold uppercase tracking-widest flex items-center gap-1"><Flame size={10} /> Spicy</span>}
                    {selectedItem.isGlutenFree && <span className="px-2 py-1 border border-yellow-800 text-yellow-500 rounded text-[10px] font-bold uppercase tracking-widest flex items-center gap-1"><Wheat size={10} /> GF</span>}
                 </div>

                 <p className="text-gray-400 leading-relaxed text-sm mb-10 font-light border-l-2 border-orange-600 pl-4">
                   {selectedItem.description || "Prepared fresh upon ordering."}
                 </p>

                 {/* Add Button */}
                 <button 
                   onClick={() => addToCart(selectedItem, 1)}
                   className="w-full py-4 bg-orange-600 text-white font-bold text-lg rounded-none uppercase tracking-widest hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
                 >
                   Add to Order <ChevronRight size={18} />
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
             <button className="w-full bg-white text-black p-4 rounded-none shadow-2xl flex items-center justify-between group hover:bg-gray-100 transition-all border-l-4 border-orange-600">
                <div className="flex items-center gap-4">
                   <div className="bg-black text-white w-10 h-10 flex items-center justify-center font-bold text-lg">
                     {cartCount}
                   </div>
                   <div className="flex flex-col items-start">
                      <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Total</span>
                      <span className="font-bold text-xl leading-none">
                        {formatPrice(cartTotal.toString())}
                      </span>
                   </div>
                </div>
                <div className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider">
                   View Cart <ChevronRight size={18} className="text-orange-600" />
                </div>
             </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// --- MOCK DATA ---
const MOCK_RESTAURANT_DATA: RestaurantData = {
  id: 'mock-1',
  name: 'Carbon & Coal',
  description: 'Wood-fired grill and modern plates.',
  address: '88 District Blvd, Metro City',
  coverImage: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop',
  logo: null,
  currency: 'USD',
  categories: [
    {
      id: 'small-plates',
      name: 'Small Plates',
      items: [
        { id: '1', name: 'Charred Octopus', description: 'Spanish octopus, romesco sauce, fingerling potatoes, burnt lemon.', price: '18.00', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=500&auto=format&fit=crop', isVegetarian: false, isGlutenFree: true, isSpicy: true },
        { id: '2', name: 'Burrata & Fig', description: 'Fresh burrata, balsamic glaze, mission figs, grilled sourdough.', price: '16.00', image: 'https://images.unsplash.com/photo-1608039783021-6116a558f0c5?q=80&w=500&auto=format&fit=crop', isVegetarian: true, isGlutenFree: false, isSpicy: false },
      ]
    },
    {
      id: 'wood-fire',
      name: 'Wood Fire Grill',
      items: [
        { id: '3', name: 'Wagyu Flank Steak', description: '8oz Australian Wagyu, chimichurri, blistered tomatoes.', price: '42.00', image: 'https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=500&auto=format&fit=crop', isVegetarian: false, isGlutenFree: true, isSpicy: false },
        { id: '4', name: 'Smoked Cauliflower', description: 'Whole roasted cauliflower, tahini yogurt, pomegranate, herbs.', price: '22.00', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=500&auto=format&fit=crop', isVegetarian: true, isGlutenFree: true, isSpicy: true },
      ]
    }
  ]
};