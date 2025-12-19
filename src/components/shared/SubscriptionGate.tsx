"use client";

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

interface SubscriptionGateProps {
    children: React.ReactNode;
    fallback?: React.ReactNode;
}

const DefaultFallback = () => (
    <div className="flex flex-col items-center justify-center p-8 border border-zinc-800 rounded-2xl bg-zinc-900/50 backdrop-blur-sm text-center">
        <h3 className="text-xl font-semibold text-white mb-2">Premium Feature</h3>
        <p className="text-zinc-400 mb-6 max-w-sm">
            This tool is only available to subscribers. Upgrade your plan to gain instant access.
        </p>
        <Link
            href="/pricing"
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium"
        >
            View Plans
        </Link>
    </div>
);

export const SubscriptionGate: React.FC<SubscriptionGateProps> = ({ children, fallback }) => {
    const { isPremium, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
        );
    }

    if (!isPremium) {
        return <>{fallback || <DefaultFallback />}</>;
    }

    return <>{children}</>;
};
