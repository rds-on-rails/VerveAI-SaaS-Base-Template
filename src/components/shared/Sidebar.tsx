"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    CreditCard,
    Users,
    Settings,
    ShieldCheck,
    Sparkles,
    ChevronRight
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const SidebarItem = ({ href, icon: Icon, label, hidden = false }: any) => {
    const pathname = usePathname();
    const isActive = pathname === href;

    if (hidden) return null;

    return (
        <Link
            href={href}
            className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
            )}
        >
            <Icon className={cn("w-5 h-5", isActive ? "text-white" : "text-zinc-500 group-hover:text-indigo-400")} />
            <span className="font-medium">{label}</span>
            {isActive && <ChevronRight className="ml-auto w-4 h-4 opacity-50" />}
        </Link>
    );
};

export default function Sidebar() {
    const { user, subscription } = useAuth();

    // Custom logic: check if user is agency admin (mocking for template)
    const isAgencyAdmin = user?.email?.endsWith('@verveai.co');

    return (
        <aside className="w-64 h-screen sticky top-0 bg-black border-r border-zinc-800 p-6 flex flex-col">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                    <Sparkles className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">VerveAI SaaS</span>
            </div>

            <nav className="flex-grow space-y-2">
                <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4 px-4">
                    General
                </div>
                <SidebarItem href="/dashboard" icon={LayoutDashboard} label="AI Tools" />
                <SidebarItem href="/pricing" icon={CreditCard} label="Billing" />
                <SidebarItem href="/team" icon={Users} label="Team" />

                <div className="mt-8 text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4 px-4">
                    Administration
                </div>
                <SidebarItem href="/admin/client" icon={ShieldCheck} label="Account Admin" />
                <SidebarItem
                    href="/admin/agency"
                    icon={Settings}
                    label="Agency Global"
                    hidden={!isAgencyAdmin}
                />
            </nav>

            {user && (
                <div className="mt-auto pt-6 border-t border-zinc-800">
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-bold">
                            {user.email?.[0].toUpperCase()}
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="text-sm font-semibold truncate text-white">{user.email}</span>
                            <span className="text-[10px] text-zinc-500 uppercase">
                                {subscription?.role || 'Free Tier'}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </aside>
    );
}
