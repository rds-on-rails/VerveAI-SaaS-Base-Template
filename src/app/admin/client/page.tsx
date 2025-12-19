"use client";

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Users, CreditCard, PenLine, Settings } from 'lucide-react';

export default function ClientAdminPage() {
    const { user, subscription } = useAuth();

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Team Settings</h1>
                    <p className="text-zinc-500">Manage your workspace and billing preferences.</p>
                </div>
                <button className="px-6 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors text-white font-medium flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    General Settings
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                <div className="md:col-span-2 space-y-8">
                    {/* Team Section */}
                    <section className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <Users className="w-5 h-5 text-indigo-500" />
                                Team Members
                            </h2>
                            <button className="text-sm font-bold text-indigo-500 hover:text-indigo-400 transition-colors">Invite Member</button>
                        </div>

                        <div className="space-y-4">
                            {[
                                { email: user?.email, role: 'Owner', status: 'Active' },
                                { email: 'sarah@example.com', role: 'Editor', status: 'Active' },
                                { email: 'mike@example.com', role: 'Viewer', status: 'Pending' },
                            ].map((member, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-zinc-900 border border-zinc-800/50 hover:border-zinc-700 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-xs">
                                            {member.email?.[0].toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">{member.email}</p>
                                            <p className="text-[10px] text-zinc-500 uppercase">{member.role}</p>
                                        </div>
                                    </div>
                                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${member.status === 'Active' ? 'text-indigo-500 bg-indigo-500/5' : 'text-zinc-500 bg-zinc-500/5'
                                        }`}>
                                        {member.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Activity Section */}
                    <section className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <PenLine className="w-5 h-5 text-indigo-500" />
                            Usage History
                        </h2>
                        <div className="h-40 flex items-center justify-center border border-dashed border-zinc-800 rounded-2xl italic text-zinc-600">
                            Usage graph visualization will be rendered here.
                        </div>
                    </section>
                </div>

                <div className="space-y-8">
                    {/* Billing Card */}
                    <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl shadow-indigo-500/5">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-indigo-600/10 flex items-center justify-center">
                                <CreditCard className="w-5 h-5 text-indigo-500" />
                            </div>
                            <div>
                                <h2 className="font-bold">Billing Plan</h2>
                                <p className="text-[10px] text-zinc-500 uppercase tracking-wider">{subscription?.role || 'Basic'}</p>
                            </div>
                        </div>

                        <div className="mb-8">
                            <div className="flex items-baseline gap-1">
                                <span className="text-3xl font-bold">$29</span>
                                <span className="text-zinc-500 text-sm">/ month</span>
                            </div>
                            <p className="text-xs text-zinc-400 mt-2">Next payment on January 14, 2026</p>
                        </div>

                        <button className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all shadow-lg shadow-indigo-500/20 mb-3">
                            Manage in Stripe
                        </button>
                        <p className="text-[10px] text-center text-zinc-600 tracking-tight">
                            Invoices and payment methods are managed via Stripe Secure Portal.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
