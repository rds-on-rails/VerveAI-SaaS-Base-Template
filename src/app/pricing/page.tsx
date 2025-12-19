"use client";

import React, { useEffect, useState } from 'react';
import { db } from '@/lib/firebase/config';
import { collection, query, where, getDocs, onSnapshot } from 'firebase/firestore';
import { useAuth } from '@/context/AuthContext';
import { Check } from 'lucide-react';

interface Product {
    id: string;
    name: string;
    description: string;
    images: string[];
    metadata: Record<string, any>;
    prices: Price[];
}

interface Price {
    id: string;
    unit_amount: number;
    currency: string;
    interval: string;
}

export default function PricingPage() {
    const { user, isPremium } = useAuth();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const productsRef = collection(db, 'products');
        const q = query(productsRef, where('active', '==', true));

        const unsubscribe = onSnapshot(q, async (snapshot) => {
            const productPromises = snapshot.docs.map(async (docSnap) => {
                const productData = docSnap.data();
                const pricesRef = collection(db, 'products', docSnap.id, 'prices');
                const pricesSnapshot = await getDocs(query(pricesRef, where('active', '==', true)));

                const prices = pricesSnapshot.docs.map(pDoc => ({
                    id: pDoc.id,
                    ...pDoc.data()
                })) as Price[];

                return {
                    id: docSnap.id,
                    ...productData,
                    prices
                } as Product;
            });

            const productsWithPrices = await Promise.all(productPromises);
            setProducts(productsWithPrices);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleSubscribe = async (priceId: string) => {
        if (!user) {
            alert("Please sign in to subscribe.");
            return;
        }

        try {
            const checkoutSessionRef = collection(db, 'customers', user.uid, 'checkout_sessions');
            // The Stripe extension listens to this collection to create a session
            const docRef = await addDoc(checkoutSessionRef, {
                price: priceId,
                success_url: window.location.origin,
                cancel_url: window.location.origin,
            });

            // Wait for the CheckoutSession to be created by the extension
            onSnapshot(docRef, (snap) => {
                const { url, error } = snap.data() || {};
                if (url) {
                    window.location.assign(url);
                }
                if (error) {
                    console.error(`An error occurred: ${error.message}`);
                }
            });
        } catch (e) {
            console.error(e);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-black flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-black text-white py-20 px-4">
            <div className="max-w-6xl mx-auto text-center">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                    Simple, Transparent Pricing
                </h1>
                <p className="text-zinc-400 text-lg mb-12">
                    Choose the plan that fits your needs. Scale as you grow.
                </p>

                <div className="grid md:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="p-8 rounded-3xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-md flex flex-col text-left hover:border-indigo-500/50 transition-all group">
                            <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                            <p className="text-zinc-400 mb-6 flex-grow">{product.description}</p>

                            <div className="mb-8">
                                <span className="text-4xl font-bold">${(product.prices[0]?.unit_amount || 0) / 100}</span>
                                <span className="text-zinc-500"> / {product.prices[0]?.interval}</span>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {product.metadata?.features?.split(',').map((feature: string, i: number) => (
                                    <li key={i} className="flex items-center gap-3 text-zinc-300">
                                        <Check className="w-5 h-5 text-indigo-500" />
                                        <span>{feature.trim()}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => handleSubscribe(product.prices[0].id)}
                                className="w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-colors disabled:opacity-50"
                                disabled={isPremium}
                            >
                                {isPremium ? 'Active Plan' : 'Get Started'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
