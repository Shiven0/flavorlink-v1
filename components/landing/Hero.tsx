'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ChefHat, Sparkles } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-background pt-16 md:pt-20 lg:pt-32 pb-16">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none z-0">
                <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />
            </div>

            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-sm font-medium text-orange-800 mb-6"
                    >
                        <Sparkles className="mr-2 h-4 w-4 text-orange-600" />
                        <span>Revolutionizing Restaurant Management</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="max-w-4xl text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl md:text-7xl lg:text-8xl"
                    >
                        Digital Menus for <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">
                            Modern Dining
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-6 max-w-2xl text-lg sm:text-xl text-gray-600"
                    >
                        Elevate your guest experience with Flavorlink. Create stunning digital menus,
                        manage orders effortlessly, and gain actionable insights—all in one platform.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-10 flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto"
                    >
                        <Link href="/auth/register" className="w-full sm:w-auto">
                            <Button size="lg" className="w-full sm:w-auto px-8 h-12 text-base rounded-full bg-orange-600 hover:bg-orange-700 shadow-lg shadow-orange-600/20 transition-all hover:scale-105">
                                Get Started Free
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="/menu/demo-restaurant" className="w-full sm:w-auto">
                            <Button size="lg" variant="outline" className="w-full sm:w-auto px-8 h-12 text-base rounded-full border-2 hover:bg-gray-50 transition-all hover:scale-105">
                                <ChefHat className="mr-2 h-5 w-5" />
                                View Demo
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Hero Image / Mockup Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="mt-16 w-full max-w-5xl"
                    >
                        <div className="relative rounded-2xl border bg-white/50 backdrop-blur-sm p-2 shadow-2xl lg:rounded-3xl">
                            <div className="absolute -top-12 -left-12 -z-10 h-48 w-48 rounded-full bg-gradient-to-br from-orange-400 to-amber-300 opacity-20 blur-3xl" />
                            <div className="absolute -bottom-12 -right-12 -z-10 h-48 w-48 rounded-full bg-gradient-to-br from-blue-400 to-purple-300 opacity-20 blur-3xl" />

                            <div className="aspect-[16/9] overflow-hidden rounded-xl bg-gray-100 relative group">
                                {/* Placeholder for a dashboard screenshot or app interface */}
                                <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gradient-to-br from-gray-50 to-gray-100">
                                    <div className="text-center">
                                        <p className="text-lg font-medium">Dashboard Preview</p>
                                        <p className="text-sm">Interactive Dashboard UI would go here</p>
                                    </div>
                                </div>

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
