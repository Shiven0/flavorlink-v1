'use client';

import { motion } from 'framer-motion';
import { QrCode, Smartphone, BarChart3, Clock, Utensils, ShieldCheck } from 'lucide-react';

const features = [
    {
        icon: QrCode,
        title: 'Instant QR Menus',
        description: 'Generate unique QR codes for your tables. Customers scan to view your menu instantly—no app download required.',
        color: 'text-blue-600',
        bg: 'bg-blue-50',
    },
    {
        icon: Smartphone,
        title: 'Mobile-First Design',
        description: 'Menus are optimized for all devices, ensuring a beautiful and smooth experience for every customer.',
        color: 'text-orange-600',
        bg: 'bg-orange-50',
    },
    {
        icon: BarChart3,
        title: 'Real-Time Analytics',
        description: 'Track views, popular items, and customer preferences to make data-driven decisions for your business.',
        color: 'text-purple-600',
        bg: 'bg-purple-50',
    },
    {
        icon: Clock,
        title: 'Easy Updates',
        description: 'Change prices, add items, or mark dishes as sold out in seconds. Your digital menu is always up-to-date.',
        color: 'text-green-600',
        bg: 'bg-green-50',
    },
    {
        icon: Utensils,
        title: 'Allergen Info',
        description: 'Clearly display ingredients and allergens to help customers make informed and safe dining choices.',
        color: 'text-red-600',
        bg: 'bg-red-50',
    },
    {
        icon: ShieldCheck,
        title: 'Secure & Reliable',
        description: 'Built with modern security standards to keep your data safe and your menu accessible 24/7.',
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
    },
];

export default function Features() {
    return (
        <section className="py-24 bg-gray-50/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-base font-semibold text-orange-600 tracking-wide uppercase">Features</h2>
                    <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Everything you need to run a modern restaurant
                    </p>
                    <p className="mt-4 text-lg text-gray-600">
                        Flavorlink provides a comprehensive suite of tools designed to streamline your operations and delight your customers.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative group bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-orange-100"
                        >
                            <div className={`inline-flex p-3 rounded-xl ${feature.bg} ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
