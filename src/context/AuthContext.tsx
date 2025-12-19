"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase/config';

interface Subscription {
    id: string;
    status: 'active' | 'past_due' | 'canceled' | 'unpaid' | 'incomplete' | 'incomplete_expired' | 'trialing';
    role: string | null;
    items: any[];
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    subscription: Subscription | null;
    isPremium: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    subscription: null,
    isPremium: false,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [subscription, setSubscription] = useState<Subscription | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user);

            if (user) {
                // Listen to subscription status
                const subscriptionsRef = collection(db, 'customers', user.uid, 'subscriptions');
                const q = query(subscriptionsRef, where('status', 'in', ['active', 'trialing']));

                const unsubscribeSub = onSnapshot(q, (snapshot) => {
                    if (!snapshot.empty) {
                        const subData = snapshot.docs[0].data();
                        setSubscription({
                            id: snapshot.docs[0].id,
                            status: subData.status,
                            role: subData.role || null,
                            items: subData.items || [],
                        });
                    } else {
                        setSubscription(null);
                    }
                    setLoading(false);
                });

                return () => unsubscribeSub();
            } else {
                setSubscription(null);
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    const isPremium = !!subscription && (subscription.status === 'active' || subscription.status === 'trialing');

    return (
        <AuthContext.Provider value={{ user, loading, subscription, isPremium }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
