'use client';
import { useWallet } from '@solana/wallet-adapter-react';
import { useEffect, useState } from 'react';
import { getFairScore } from '@/lib/fairscale';
import { ScoreData } from '@/lib/tiers';
import ScoreDisplay from '@/components/ScoreDisplay';
import { Gem, ArrowRight, ArrowLeft, User } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    const { publicKey } = useWallet();
    const [scoreData, setScoreData] = useState<ScoreData | null>(null);

    useEffect(() => {
        if (publicKey) {
            getFairScore(publicKey.toString()).then(setScoreData);
        }
    }, [publicKey]);

    if (!publicKey) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <h2 className="text-2xl font-bold text-white mb-4">Connect Wallet</h2>
                <p className="text-gray-400">Please connect your wallet to view your dashboard.</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-12">
            {/* Back Button */}
            <Link
                href="/"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
            >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span>Back to Home</span>
            </Link>

            <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-white/5 rounded-full">
                    <User className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                    <p className="text-gray-400 font-mono text-sm">{publicKey.toString().slice(0, 4)}...{publicKey.toString().slice(-4)}</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-12 items-start">
                {/* Left: Score Card */}
                <div className="w-full md:w-1/3">
                    {scoreData ? (
                        <ScoreDisplay data={scoreData} />
                    ) : (
                        <div className="glass-card h-64 rounded-2xl animate-pulse flex items-center justify-center text-gray-500">
                            Loading Score...
                        </div>
                    )}
                </div>

                {/* Right: Gated Sections */}
                <div className="w-full md:w-2/3 space-y-6">
                    <h2 className="text-xl font-bold text-white mb-4">Available Tiers & Content</h2>

                    <div className="grid gap-4">
                        {[
                            { tier: 'bronze', label: 'Community Access', desc: 'Basic forums and public channels', href: '#' },
                            { tier: 'silver', label: 'Early Birds', desc: 'Get notified 1 hour before mints', href: '#' },
                            { tier: 'gold', label: 'Premium Alpha', desc: 'Exclusive market analysis and signals', href: '/premium' },
                            { tier: 'platinum', label: 'Whale Lounge', desc: 'Direct access to founders and OTC deals', href: '/premium' },
                        ].map((item) => {
                            // In a real app we'd compare tiers properly
                            // For visual Dashboard we just list/link them.

                            return (
                                <Link
                                    href={item.href}
                                    key={item.tier}
                                    className="glass-card p-4 rounded-xl flex items-center justify-between group hover:bg-white/5 transition-all hover:translate-x-1"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center
                       ${item.tier === 'gold' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                                                item.tier === 'platinum' ? 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/20' :
                                                    item.tier === 'silver' ? 'bg-slate-400/10 text-slate-400 border border-slate-400/20' :
                                                        'bg-orange-900/20 text-orange-600 border border-orange-900/20'}
                     `}>
                                            <Gem className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-white group-hover:text-indigo-300 transition-colors">{item.label}</h3>
                                            <p className="text-sm text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-600 group-hover:text-white transition-colors">
                                        <span>Access</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
