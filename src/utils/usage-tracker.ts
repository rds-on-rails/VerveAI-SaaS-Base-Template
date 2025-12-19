import { db } from '@/lib/firebase/config';
import { collection, addDoc, serverTimestamp, increment, doc, updateDoc } from 'firebase/firestore';

export const logUsage = async (userId: string, tokens: number, feature: string) => {
    try {
        // 1. Log the individual transaction
        await addDoc(collection(db, 'usage_logs'), {
            userId,
            tokens,
            feature,
            timestamp: serverTimestamp(),
        });

        // 2. Increment the total usage counter for the user
        const customerRef = doc(db, 'customers', userId);
        await updateDoc(customerRef, {
            totalTokensUsed: increment(tokens),
            lastActive: serverTimestamp(),
        });

        console.log(`Log successful: ${tokens} tokens for ${feature}`);
    } catch (error) {
        console.error('Error logging usage:', error);
    }
};
