'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChefHat, ScanLine, Smartphone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden bg-[#0a0a0a] text-white">
      
      {/* --- 1. CINEMATIC BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
        {/* A dark, high-end restaurant texture/image overlay */}
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale mix-blend-overlay"
        />
        {/* Gradient fade to make text readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]/60" />
        
        {/* Orange Glow Effects (The "Vibe") */}
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-orange-600/20 rounded-full blur-[150px] opacity-40 animate-pulse" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[150px] opacity-30" />
      </div>

      {/* --- 2. MAIN CONTENT --- */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Typography & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="h-[1px] w-12 bg-orange-500"></div>
              <span className="text-orange-500 font-bold tracking-[0.2em] uppercase text-xs">
                The New Standard
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-8"
            >
              Menu <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                Meet Digital.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 max-w-xl mb-10 font-light leading-relaxed border-l-2 border-gray-800 pl-6"
            >
              Flavorlink replaces outdated paper menus with a stunning, 
              <span className="text-white font-medium"> contactless experience</span>. 
              Update instantly. Sell more visuals. Delight your guests.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/register">
                <button className="h-14 px-10 bg-orange-600 hover:bg-orange-500 text-white text-lg font-bold rounded-full transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(234,88,12,0.5)] flex items-center gap-2 group">
                  Get Started 
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <button className="h-14 px-10 border border-white/10 hover:bg-white/5 text-white text-lg font-medium rounded-full transition-all flex items-center gap-2 backdrop-blur-md">
                <ChefHat className="w-5 h-5 text-gray-400" />
                View Demo
              </button>
            </motion.div>
          </div>

          {/* RIGHT: The "Scanner" Visual (Interactive Simulation) */}
          <div className="lg:col-span-5 relative h-[600px] flex items-center justify-center">
             
             {/* The QR Stand (Physical Object) */}
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.4, duration: 0.8 }}
               className="absolute bottom-20 z-10"
             >
                {/* 3D Glass Card Effect */}
                <div className="w-64 h-80 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center shadow-2xl relative transform rotate-x-12 rotate-y-12 transition-transform hover:rotate-0 duration-500">
                   {/* Gloss shine */}
                   <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none rounded-t-2xl"></div>
                   
                   <div className="bg-white p-4 rounded-xl shadow-lg mb-4">
                      {/* Actual QR SVG pattern */}
                      <svg viewBox="0 0 100 100" className="w-32 h-32 text-gray-900 fill-current">
                        <path d="M0 0h30v30H0V0zm40 0h60v10H40V0zm0 20h20v10H40V20zm30 0h30v30H70V20zM0 40h30v10H0V40zm40 10h20v30H40V50zm30-10h30v10H70V40zm-30 40h60v20H40V80zM0 60h30v40H0V60z" />
                        <rect x="5" y="5" width="20" height="20" />
                        <rect x="75" y="25" width="20" height="20" />
                        <rect x="5" y="65" width="20" height="20" />
                      </svg>
                   </div>
                   <div className="text-center">
                     <p className="text-white font-serif text-xl tracking-widest">MENU</p>
                     <p className="text-orange-400 text-xs tracking-[0.3em] mt-1">SCAN ME</p>
                   </div>
                </div>
                {/* Shadow/Reflection under the card */}
                <div className="w-64 h-4 bg-black/50 blur-xl rounded-[100%] mx-auto mt-4"></div>
             </motion.div>

             {/* The Scanner Beam (Animation) */}
             <motion.div 
               animate={{ y: [0, 100, 0], opacity: [0, 1, 0] }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute bottom-48 z-20 w-80 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent shadow-[0_0_20px_rgba(249,115,22,1)]"
             />

             {/* The Phone (Digital Result) */}
             <motion.div 
               initial={{ y: 50, opacity: 0 }}
               animate={{ y: -80, opacity: 1 }}
               transition={{ delay: 0.8, duration: 0.8, type: "spring" }}
               className="absolute top-10 right-0 md:right-10 z-30 w-[260px] bg-black border-[6px] border-gray-800 rounded-[2.5rem] shadow-2xl overflow-hidden"
             >
                {/* Dynamic Island */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-40"></div>
                
                {/* Screen UI */}
                <div className="bg-gray-900 h-[500px] w-full relative">
                   {/* App Content */}
                   <div className="relative h-full w-full">
                      {/* Header Image */}
                      <div className="h-40 w-full bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80')] bg-cover bg-center">
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                      </div>
                      
                      <div className="px-4 -mt-8 relative z-10">
                         <div className="flex justify-between items-end mb-4">
                           <div>
                             <h3 className="text-white font-bold text-xl">Steakhouse</h3>
                             <div className="flex text-orange-500 text-xs gap-1 mt-1">
                               <span>★★★★★</span>
                               <span className="text-gray-500">(128)</span>
                             </div>
                           </div>
                           <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white shadow-lg">
                             <ScanLine size={16} />
                           </div>
                         </div>

                         {/* Menu Categories */}
                         <div className="flex gap-2 overflow-x-hidden mb-4 opacity-70">
                            <span className="text-white text-xs border-b-2 border-orange-500 pb-1">Popular</span>
                            <span className="text-gray-500 text-xs pb-1">Starters</span>
                            <span className="text-gray-500 text-xs pb-1">Mains</span>
                            <span className="text-gray-500 text-xs pb-1">Drinks</span>
                         </div>

                         {/* Menu Items (Animated List) */}
                         <div className="space-y-3">
                            {[1, 2, 3].map((item) => (
                              <motion.div 
                                key={item}
                                initial={{ x: 20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 1 + (item * 0.2) }}
                                className="flex gap-3 bg-gray-800/50 p-2 rounded-xl border border-white/5 backdrop-blur-sm"
                              >
                                <div className="w-14 h-14 rounded-lg bg-gray-700 overflow-hidden">
                                   <img src={`https://source.unsplash.com/random/100x100?food&sig=${item}`} alt="" className="w-full h-full object-cover opacity-80" />
                                </div>
                                <div className="flex-1">
                                   <div className="h-3 w-20 bg-gray-700 rounded mb-2"></div>
                                   <div className="h-2 w-12 bg-gray-800 rounded"></div>
                                </div>
                                <div className="text-orange-400 font-bold text-sm mt-1">$24</div>
                              </motion.div>
                            ))}
                         </div>
                      </div>
                      
                      {/* Add to Cart Floating Button */}
                      <motion.div 
                        initial={{ y: 50 }}
                        animate={{ y: 0 }}
                        transition={{ delay: 2 }}
                        className="absolute bottom-4 left-4 right-4 bg-orange-600 h-12 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-lg"
                      >
                        View Order (2)
                      </motion.div>
                   </div>
                </div>
             </motion.div>

          </div>
        </div>

        {/* --- 3. BOTTOM STATS BAR --- */}
        <div className=" left-0 w-full border-t border-white/10 bg-black/50 backdrop-blur-md hidden md:block">
          <div className="container mx-auto px-6 py-6 flex justify-between items-center text-gray-500 text-sm">
            <div className="flex gap-12">
               <div>
                 <span className="block text-white font-bold text-xl">2.5s</span>
                 <span className="text-xs uppercase tracking-wider">Load Time</span>
               </div>
               <div>
                 <span className="block text-white font-bold text-xl">15%</span>
                 <span className="text-xs uppercase tracking-wider">Avg. Upsell</span>
               </div>
               <div>
                 <span className="block text-white font-bold text-xl">0%</span>
                 <span className="text-xs uppercase tracking-wider">Commission</span>
               </div>
            </div>
            <div className="flex items-center gap-2 opacity-50">
               <Smartphone size={16} />
               <span>Works on iOS & Android</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}