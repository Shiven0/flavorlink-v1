'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Utensils, ArrowRight, ChefHat, Sparkles, QrCode, Smartphone, 
  BarChart3, Zap, ShieldCheck, Menu, X, Star, Check, PlayCircle,
  MoveRight, ScanLine, Palette, Plus
} from 'lucide-react';
import Hero from './Hero';

// --- UTILS & COMPONENTS ---

const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(' ');

// A reusable subtle grid background component
const BackgroundGrid = () => (
  <div className="absolute inset-0 z-0 pointer-events-none">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
    <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-orange-500 opacity-20 blur-[100px]"></div>
    <div className="absolute right-0 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-amber-500 opacity-10 blur-[120px]"></div>
  </div>
);

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' }>(
  ({ className = '', variant = 'primary', ...props }, ref) => {
    const variants = {
      primary: "bg-orange-600 text-white hover:bg-orange-700 shadow-lg shadow-orange-500/25 border border-orange-500",
      secondary: "bg-white text-gray-900 hover:bg-gray-50 border border-gray-200 shadow-sm",
      outline: "bg-transparent border border-white/20 text-white hover:bg-white/10",
      ghost: "bg-transparent text-gray-600 hover:text-orange-600 hover:bg-orange-50/50",
    };
    
    return (
      <button 
        ref={ref} 
        className={cn(
          "inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 disabled:opacity-50 h-11 px-6 active:scale-95",
          variants[variant],
          className
        )} 
        {...props} 
      />
    );
  }
);
Button.displayName = "Button";

// --- SECTIONS ---

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
      scrolled ? "bg-white/80 backdrop-blur-xl border-gray-200/50 py-3" : "bg-transparent border-transparent py-5"
    )}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 text-white shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
            <Utensils size={20} />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">Flavorlink</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 bg-gray-100/50 p-1 rounded-full border border-gray-200/50 backdrop-blur-sm">
          {['Features', 'How it Works', 'Pricing'].map((item) => (
            <Link key={item} href={`#${item.toLowerCase().replace(/\s/g, '-')}`}>
              <span className="px-5 py-2 rounded-full text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-white transition-all cursor-pointer block">
                {item}
              </span>
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/auth/login" className="text-sm font-semibold text-gray-600 hover:text-orange-600 px-4">
            Sign In
          </Link>
          <Link href="/auth/register">
            <Button variant="primary" className="rounded-full h-10">Get Started</Button>
          </Link>
        </div>

        <button className="md:hidden p-2 text-gray-600" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 p-4 shadow-xl flex flex-col gap-4"
          >
            {['Features', 'How it Works', 'Pricing'].map((item) => (
              <Link key={item} href="#" className="text-lg font-medium text-gray-700 p-2" onClick={() => setIsOpen(false)}>
                {item}
              </Link>
            ))}
            <hr />
            <div className="flex flex-col gap-3">
              <Button variant="secondary" className="w-full justify-center">Log In</Button>
              <Button variant="primary" className="w-full justify-center">Get Started</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};


// Bento Grid Layout for Features
const Features = () => {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-bold text-orange-600 tracking-wide uppercase mb-3">Power Packed</h2>
          <p className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Everything you need,<br/> nothing you don't.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
          
          {/* Feature 1: Large - QR Code */}
          <div className="md:col-span-6 lg:col-span-8 bg-gray-50 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-gray-100">
            <div className="relative z-10 max-w-md">
              <div className="w-12 h-12 rounded-2xl bg-orange-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-orange-500/30">
                <QrCode />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Instant QR Generation</h3>
              <p className="text-gray-600 text-lg">Generate unique, branded QR codes for every table. Track which tables are ordering the most and optimize your layout.</p>
            </div>
            <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-50 group-hover:scale-105 transition-transform duration-500">
               {/* Abstract Visual */}
               <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-2xl shadow-xl border border-gray-200 p-2 rotate-[-6deg]">
                  <div className="w-full h-full border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center">
                    <QrCode size={64} className="text-gray-300" />
                  </div>
               </div>
            </div>
          </div>

          {/* Feature 2: Tall - Mobile First */}
          <div className="md:col-span-6 lg:col-span-4 bg-gray-900 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden group border border-gray-800">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-gray-800 flex items-center justify-center text-white mb-6 border border-gray-700">
                <Smartphone className="text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Mobile First</h3>
              <p className="text-gray-400">Blazing fast load times. No app download required for your customers.</p>
            </div>
            <div className="absolute bottom-[-20px] right-[-20px] w-64 h-64 bg-gradient-to-tr from-orange-600 to-amber-500 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
          </div>

          {/* Feature 3: Medium - Analytics */}
          <div className="md:col-span-6 lg:col-span-4 bg-orange-50 rounded-[2.5rem] p-8 relative overflow-hidden group border border-orange-100 hover:border-orange-200 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-orange-600 mb-6 shadow-sm">
              <BarChart3 />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Real-time Analytics</h3>
            <p className="text-gray-600">Know your best sellers instantly.</p>
            <div className="mt-6 h-24 flex items-end gap-2 opacity-50">
               {[40, 70, 45, 90, 60, 80].map((h, i) => (
                 <div key={i} className="w-full bg-orange-400 rounded-t-sm" style={{ height: `${h}%` }}></div>
               ))}
            </div>
          </div>

          {/* Feature 4: Medium - Customization */}
          <div className="md:col-span-6 lg:col-span-4 bg-white rounded-[2.5rem] p-8 relative overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100 group">
             <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
              <Palette />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Brand Customization</h3>
            <p className="text-gray-600">Your logo, your colors, your font.</p>
            <div className="absolute top-4 right-4 flex gap-2">
              <div className="w-4 h-4 rounded-full bg-orange-500"></div>
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              <div className="w-4 h-4 rounded-full bg-purple-500"></div>
            </div>
          </div>

          {/* Feature 5: Medium - Updates */}
          <div className="md:col-span-12 lg:col-span-4 bg-gray-50 rounded-[2.5rem] p-8 relative overflow-hidden border border-gray-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 mb-6">
                <Zap />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Instant Updates</h3>
              <p className="text-gray-600">86 an item in one click.</p>
            </div>
            <div className="mt-4 bg-white p-3 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
               <span className="text-sm font-medium text-gray-500">Avocado Toast</span>
               <div className="h-6 px-2 bg-red-100 text-red-600 rounded text-xs font-bold flex items-center">SOLD OUT</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const Steps = () => {
  return (
    <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Mesh */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-900/40 via-gray-900 to-gray-900"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-base font-bold text-orange-500 uppercase tracking-wider mb-2">Workflow</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Setup in minutes, <br/>not days.</h3>
            <p className="text-gray-400 text-lg mb-8">We've stripped away the complexity. Flavorlink is designed for busy restaurant owners who need results fast.</p>
            
            <div className="space-y-8">
               {[
                 { title: "Create Profile", desc: "Upload your logo and business details." },
                 { title: "Digitize Menu", desc: "Add items, upload photos, and set prices." },
                 { title: "Print QR Codes", desc: "Download the pre-generated PDF and place on tables." }
               ].map((step, i) => (
                 <div key={i} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full border border-gray-700 bg-gray-800 flex items-center justify-center font-bold text-xl text-gray-500 group-hover:bg-orange-600 group-hover:text-white group-hover:border-orange-600 transition-all">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1 group-hover:text-orange-400 transition-colors">{step.title}</h4>
                      <p className="text-gray-500">{step.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="relative">
             <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl blur-2xl opacity-20"></div>
             <div className="relative bg-gray-800 border border-gray-700 rounded-3xl p-8 aspect-square flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-orange-500/10 rounded-full flex items-center justify-center mb-6 animate-pulse">
                   <QrCode className="text-orange-500 w-12 h-12" />
                </div>
                <h4 className="text-2xl font-bold mb-2">Scan to Test</h4>
                <p className="text-gray-400 max-w-xs mx-auto">Point your camera here to see how fast a Flavorlink menu loads.</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 mb-16 text-center">
        <h2 className="text-3xl font-bold">Trusted by 2,000+ Venues</h2>
      </div>
      
      {/* Infinite Scroll Effect would go here, simplified for static */}
      <div className="flex flex-wrap justify-center gap-6 px-4">
        {[
           { text: "Revenue increased by 15% in the first month. The photos make people hungry!", author: "Chef Mike", role: "Owner, Burger & Co." },
           { text: "Finally, a system that doesn't require my customers to download an app.", author: "Sarah J.", role: "Manager, The Local" },
           { text: "Support is incredible. They helped me upload my 200 item menu.", author: "David Wong", role: "Founder, Dim Sum House" },
        ].map((t, i) => (
          <div key={i} className="bg-gray-50 p-8 rounded-2xl max-w-sm border border-gray-100 hover:shadow-lg transition-shadow">
             <div className="flex gap-1 text-orange-400 mb-4">
               {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
             </div>
             <p className="text-gray-700 font-medium mb-6 text-lg">"{t.text}"</p>
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300"></div>
               <div>
                 <p className="font-bold text-gray-900 text-sm">{t.author}</p>
                 <p className="text-gray-500 text-xs">{t.role}</p>
               </div>
             </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-20 relative overflow-hidden">
     <div className="absolute inset-0 bg-orange-600"></div>
     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
     <div className="absolute -top-24 -right-24 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
     
     <div className="container mx-auto px-4 relative z-10 text-center text-white">
       <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to ditch the PDF?</h2>
       <p className="text-orange-100 text-xl max-w-2xl mx-auto mb-10">Join the digital revolution. Set up your menu today and start taking orders smarter.</p>
       <div className="flex flex-col sm:flex-row justify-center gap-4">
         <button className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-50 transition-colors shadow-xl">
           Get Started for Free
         </button>
         <button className="bg-orange-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-800 transition-colors border border-orange-500">
           Schedule Demo
         </button>
       </div>
       <p className="mt-6 text-sm text-orange-200 opacity-80">No credit card required • Cancel anytime</p>
     </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-50 border-t border-gray-200 py-16">
    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
       <div className="flex items-center gap-2">
         <div className="bg-orange-600 p-1.5 rounded-lg text-white">
           <Utensils size={20} />
         </div>
         <span className="text-xl font-bold text-gray-900">Flavorlink</span>
       </div>
       <div className="flex gap-8 text-sm text-gray-600">
         <Link href="#" className="hover:text-orange-600">Product</Link>
         <Link href="#" className="hover:text-orange-600">Company</Link>
         <Link href="#" className="hover:text-orange-600">Privacy</Link>
         <Link href="#" className="hover:text-orange-600">Terms</Link>
       </div>
       <p className="text-sm text-gray-400">© 2024 Flavorlink Inc.</p>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-orange-100 selection:text-orange-900 font-sans">
      {/* <Header /> */}
      <Hero />
      <Features />
      <Steps />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}