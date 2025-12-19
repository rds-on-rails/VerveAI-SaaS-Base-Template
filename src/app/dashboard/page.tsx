"use client";

import React from 'react';
import { SubscriptionGate } from '@/components/shared/SubscriptionGate';
import { Sparkles, Zap, BrainCircuit, MessageSquareText } from 'lucide-react';
import { logUsage } from '@/utils/usage-tracker';
import { useAuth } from '@/context/AuthContext';

export default function DashboardPage() {
    const { user } = useAuth();

    const handleToolAction = async (tool: string) => {
        if (!user) return;
        // Track usage
        await logUsage(user.uid, 50, tool);
        alert(`${tool} executed! 50 tokens logged.`);
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="mb-12">
                <h1 className="text-4xl font-extrabold mb-3 flex items-center gap-3">
                    AI Toolbox
                    <span className="text-sm font-medium px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                        v2.0 Beta
                    </span>
                </h1>
                <p className="text-zinc-400 max-w-2xl text-lg">
                    Select a tool to start generating content. Each action consumes tokens from your monthly quota.
                </p>
            </div>

            {/* Hero Tool - Premium */}
            <SubscriptionGate>
                <div className="mb-10 p-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[2.5rem] shadow-2xl shadow-indigo-500/10">
                    <div className="bg-zinc-950 rounded-[2.4rem] p-10 flex flex-col md:flex-row items-center gap-10">
                        <div className="flex-grow">
                            <div className="flex items-center gap-2 mb-4">
                                <Sparkles className="text-indigo-500 w-5 h-5 fill-indigo-500" />
                                <span className="text-indigo-500 font-bold text-sm uppercase tracking-widest">Premium Power</span>
                            </div>
                            <h2 className="text-3xl font-bold mb-4">Advanced Neural Reasoning</h2>
                            <p className="text-zinc-400 mb-8 max-w-xl">
                                Leverage our most powerful model for complex problem solving, strategic planning, and deep research.
                                Optimized for high-fidelity output and extreme context window.
                            </p>
                            <button
                                onClick={() => handleToolAction('Neural Reasoning')}
                                className="px-8 py-4 bg-white text-black font-extrabold rounded-2xl hover:scale-105 transition-transform active:scale-95"
                            >
                                Launch Model
                            </button>
                        </div>
                        <div className="w-full md:w-1/3 aspect-square rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                            <BrainCircuit className="w-24 h-24 text-zinc-800 animate-pulse" />
                        </div>
                    </div>
                </div>
            </SubscriptionGate>

            {/* Other Tools Grid */}
            <div className="grid md:grid-cols-2 gap-8">
                <ToolCard
                    icon={Zap}
                    title="Rapid Content Writer"
                    description="Generate blog posts, emails, and social media copy in seconds."
                    onAction={() => handleToolAction('Content Writer')}
                />
                <ToolCard
                    icon={MessageSquareText}
                    title="Tone Translator"
                    description="Rewrite any text to match a specific brand voice or emotional tone."
                    onAction={() => handleToolAction('Tone Translator')}
                />
            </div>
        </div>
    );
}

function ToolCard({ icon: Icon, title, description, onAction }: any) {
    return (
        <div className="group p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-all hover:bg-zinc-900/60 flex flex-col items-start gap-4">
            <div className="p-4 rounded-2xl bg-zinc-800 group-hover:bg-indigo-600 transition-colors">
                <Icon className="w-6 h-6 text-indigo-400 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-4">{description}</p>
            <button
                onClick={onAction}
                className="mt-auto px-4 py-2 border border-zinc-700 rounded-lg text-sm font-bold hover:bg-zinc-800 transition-colors"
            >
                Use Tool
            </button>
        </div>
    );
}
