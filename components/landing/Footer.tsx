import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Utensils } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gray-900 border-t border-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <Utensils className="h-8 w-8 text-orange-500" />
                            <span className="text-2xl font-bold text-white">Flavorlink</span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Empowering restaurants with modern digital menu solutions. Simple, fast, and effective.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Product</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Features</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Demo</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Showcase</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Company</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Blog</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Legal</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} Flavorlink. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
