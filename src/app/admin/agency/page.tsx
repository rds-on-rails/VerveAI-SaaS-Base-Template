"use client";

import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Users, CreditCard, Activity, Globe } from 'lucide-react';

export default function AgencyAdminPage() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeSubscriptions: 0,
        totalTokens: 0,
    });

    useEffect(() => {
        // In a real app, this would be a cloud function or a batch query
        // Mocking for the template
        setStats({
            totalUsers: 142,
            activeSubscriptions: 89,
            totalTokens: 1250000,
        });
    }, []);

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Agency Global Admin</h1>
                    <p className="text-zinc-500">Overview of all clients and system health.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-4 py-2 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition-colors">Export Logs</button>
                    <button className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors text-white">System Update</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                <StatCard icon={Globe} title="Organizations" value="48" change="+4" />
                <StatCard icon={CreditCard} title="MRR" value="$12,450" change="+12%" />
                <StatCard icon={Users} title="Total Seats" value={stats.totalUsers.toString()} change="+18" />
                <StatCard icon={Activity} title="AI Tokens" value="1.2M" change="+240k" />
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 backdrop-blur-sm">
                <h2 className="text-xl font-bold mb-6">Recent Organizations</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-zinc-800">
                                <th className="pb-4 font-semibold text-zinc-400">Organization</th>
                                <th className="pb-4 font-semibold text-zinc-400">Plan</th>
                                <th className="pb-4 font-semibold text-zinc-400">Status</th>
                                <th className="pb-4 font-semibold text-zinc-400">Monthly Usage</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                            {[
                                { name: 'Acme Corp', plan: 'Enterprise', status: 'Active', usage: '84k tokens' },
                                { name: 'Stark Industries', plan: 'Pro', status: 'Active', usage: '12k tokens' },
                                { name: 'Wayne Ent', plan: 'Pro', status: 'Past Due', usage: '45k tokens' },
                                { name: 'Cyberdyne', plan: 'Starter', status: 'Active', usage: '2k tokens' },
                            ].map((org, i) => (
                                <tr key={i} className="group hover:bg-zinc-800/30 transition-colors">
                                    <td className="py-4 font-medium">{org.name}</td>
                                    <td className="py-4 text-zinc-400">{org.plan}</td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${org.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                                            }`}>
                                            {org.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-zinc-400">{org.usage}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon: Icon, title, value, change }: any) {
    return (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
            <div className="w-10 h-10 rounded-lg bg-indigo-600/10 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                <Icon className="w-5 h-5 text-indigo-500" />
            </div>
            <p className="text-sm text-zinc-500 mb-1">{title}</p>
            <div className="flex items-end gap-2">
                <h3 className="text-2xl font-bold">{value}</h3>
                <span className="text-[10px] font-bold text-green-500 mb-1">{change}</span>
            </div>
        </div>
    );
}
