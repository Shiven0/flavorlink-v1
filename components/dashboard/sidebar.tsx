'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { LayoutDashboard, Utensils, LogOut, Settings, ChevronRight } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import { cn } from '@/lib/utils';

export function Sidebar() {
    const pathname = usePathname();
    const { data: session } = useSession();
    const role = session?.user?.role;

    const links = [
        { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    ];

    if (role === 'ADMIN') {
        links.push({ name: 'All Restaurants', href: '/dashboard', icon: Utensils });
    }

    return (
        <div className="flex h-full flex-col bg-slate-950 text-white md:w-72 w-full border-r border-slate-800/50 shadow-2xl relative overflow-hidden">
            {/* Background Gradient Effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-slate-900 to-slate-950 z-0" />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
                <div className="flex h-20 items-center px-8 border-b border-slate-800/50 backdrop-blur-sm">
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold bg-linear-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent tracking-tight">
                            Flavorlink
                        </span>
                        {role === 'ADMIN' && (
                            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 mt-0.5">
                                Admin Console
                            </span>
                        )}
                    </div>
                </div>

                <nav className="flex-1 space-y-1.5 px-4 py-8">
                    {links.map((link) => {
                        const LinkIcon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    'group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-300',
                                    isActive
                                        ? 'bg-linear-to-r from-orange-600/90 to-orange-500/90 text-white shadow-lg shadow-orange-900/20 translate-x-1'
                                        : 'text-slate-400 hover:bg-slate-900 hover:text-white hover:translate-x-1'
                                )}
                            >
                                <div className="flex items-center">
                                    <LinkIcon className={cn("mr-3.5 h-5 w-5 transition-colors", isActive ? "text-white" : "text-slate-500 group-hover:text-orange-400")} />
                                    {link.name}
                                </div>
                                {isActive && <ChevronRight className="h-4 w-4 opacity-50" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 mt-auto">
                    <div className="bg-slate-900/50 rounded-2xl p-4 border border-slate-800/50 backdrop-blur-md">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 w-10 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white shadow-lg">
                                {session?.user?.name?.[0]?.toUpperCase() || 'U'}
                            </div>
                            <div className="overflow-hidden">
                                <p className="truncate text-sm font-semibold text-slate-200">{session?.user?.name || 'User'}</p>
                                <p className="truncate text-xs text-slate-500">{session?.user?.email}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => signOut()}
                            className="flex w-full items-center justify-center rounded-xl bg-slate-800 hover:bg-red-950/30 hover:text-red-400 px-3 py-2.5 text-xs font-medium text-slate-400 transition-all duration-200 group border border-transparent hover:border-red-900/30"
                        >
                            <LogOut className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                            Sign Out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
