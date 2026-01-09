'use client';

import { motion } from 'framer-motion';
import { UserPlus, FileEdit, Share2 } from 'lucide-react';

const steps = [
    {
        id: '01',
        title: 'Create an Account',
        description: 'Sign up for free in seconds. No credit card required to get started.',
        icon: UserPlus,
    },
    {
        id: '02',
        title: 'Build Your Menu',
        description: 'Add your categories, items, photos, and prices using our intuitive editor.',
        icon: FileEdit,
    },
    {
        id: '03',
        title: 'Share & Grow',
        description: 'Download your QR code, place it on tables, and watch your orders roll in.',
        icon: Share2,
    },
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        How Flavorlink Works
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Get your digital menu up and running in three simple steps.
                    </p>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Connecting Line (Desktop only) */}
                    <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gray-100 -z-10" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="flex flex-col items-center text-center"
                        >
                            <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-white border-4 border-orange-50 shadow-xl mb-8 z-10">
                                <step.icon className="h-10 w-10 text-orange-600" />
                                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold text-sm">
                                    {step.id}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                            <p className="text-gray-600 max-w-xs mx-auto">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
