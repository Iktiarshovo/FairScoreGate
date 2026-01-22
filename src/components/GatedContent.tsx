'use client';

import { useWallet } from '@solana/wallet-adapter-react';
import { ReactNode, useEffect, useState } from 'react';
import { getFairScore } from '@/lib/fairscale';
import { ScoreData, TIERS, Tier } from '@/lib/tiers';
import { Lock } from 'lucide-react';
import { TierBadge } from './TierBadge';

interface GatedContentProps {
    children: ReactNode;
    requiredTier: Tier;
    fallback?: ReactNode;
}

export default function GatedContent({ children, requiredTier, fallback }: GatedContentProps) {
    const { publicKey } = useWallet();
    const [scoreData, setScoreData] = useState<ScoreData | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (publicKey) {
            setLoading(true);
            getFairScore(publicKey.toString())
                .then(setScoreData)
                .catch(console.error)
                .finally(() => setLoading(false));
        } else {
            setScoreData(null);
        }
    }, [publicKey]);

    if (!publicKey) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
                <Lock className="w-12 h-12 text-gray-500 mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-gray-200">Wallet Connection Required</h3>
                <p className="text-gray-400">Please connect your Solana wallet to access this content.</p>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12 animate-pulse">
                <div className="text-gray-400">Verifying FairScore Tier...</div>
            </div>
        );
    }

    if (!scoreData) return null;

    const currentTierValue = TIERS[scoreData.tier.toUpperCase() as keyof typeof TIERS];
    const requiredTierValue = TIERS[requiredTier.toUpperCase() as keyof typeof TIERS];

    if (currentTierValue < requiredTierValue) {
        return fallback || (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
                <Lock className="w-12 h-12 text-gray-500 mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-gray-200">RESTRICTED ACCESS</h3>
                <p className="text-gray-400 mb-6 flex flex-col items-center gap-2">
                    <span>This content requires</span>
                    <TierBadge tier={requiredTier} />
                    <span>You are currently at</span>
                    <TierBadge tier={scoreData.tier} />
                </p>
            </div>
        );
    }

    return <>{children}</>;
}
