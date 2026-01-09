'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-3xl overflow-hidden bg-orange-600 px-6 py-16 sm:px-12 sm:py-24 lg:px-16">
                    {/* Background Patterns */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                        <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-50" />
                        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-700 rounded-full blur-3xl opacity-50" />
                    </div>

                    <div className="relative z-10 flex flex-col items-center text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"
                        >
                            Ready to modernize your restaurant?
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="mx-auto mt-6 max-w-xl text-lg text-orange-100"
                        >
                            Join thousands of restaurants using Flavorlink to streamline operations and boost customer satisfaction. Start your free trial today.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="mt-10 flex flex-col sm:flex-row gap-4"
                        >
                            <Link href="/auth/register">
                                <Button size="lg" className="w-full sm:w-auto px-8 h-12 text-base bg-white text-orange-600 hover:bg-gray-100 hover:text-orange-700 border-transparent">
                                    Get Started for Free
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                            <Link href="/menu/demo-restaurant">
                                <Button size="lg" variant="outline" className="w-full sm:w-auto px-8 h-12 text-base border-orange-400 text-white hover:bg-orange-700 hover:text-white bg-transparent">
                                    View Live Demo
                                </Button>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
