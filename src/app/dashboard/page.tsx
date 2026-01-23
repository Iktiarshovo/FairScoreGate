'use client';
import { useWallet } from '@solana/wallet-adapter-react';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { getFairScore } from '@/lib/fairscale';
import { ScoreData } from '@/lib/tiers';
import ScoreDisplay from '@/components/ScoreDisplay';
import WalletPortfolio from '@/components/WalletPortfolio';
import { Gem, ArrowRight, ArrowLeft, User, Search } from 'lucide-react';
import Link from 'next/link';

function DashboardContent() {
    const { publicKey } = useWallet();
    const searchParams = useSearchParams();
    const addressParam = searchParams.get('address');

    // Use address from URL if present, otherwise connected wallet
    const activeAddress = addressParam || publicKey?.toString();

    const [scoreData, setScoreData] = useState<ScoreData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (activeAddress) {
            setLoading(true);
            setError(null);
            getFairScore(activeAddress)
                .then(setScoreData)
                .catch(err => {
                    console.error("Failed to fetch score:", err);
                    setError(err.message || "Failed to load FairScore");
                })
                .finally(() => setLoading(false));
        }
    }, [activeAddress]);

    if (!activeAddress) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <h2 className="text-2xl font-bold text-white mb-4">Connect Wallet or Search</h2>
                <p className="text-gray-400 mb-8">Please connect your wallet or search for an address to view the dashboard.</p>

                <Link
                    href="/"
                    className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white"
                >
                    Go Back Home
                </Link>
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
                    {addressParam ? <Search className="w-6 h-6 text-indigo-400" /> : <User className="w-6 h-6 text-indigo-400" />}
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-white">
                        {addressParam ? 'Address Analysis' : 'My Dashboard'}
                    </h1>
                    <p className="text-gray-400 font-mono text-sm">
                        {activeAddress.slice(0, 4)}...{activeAddress.slice(-4)}
                        {addressParam && <span className="ml-2 text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">View Only</span>}
                    </p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-12 items-start">
                {/* Left: Score Card & Portfolio */}
                <div className="w-full md:w-1/3 space-y-6">
                    {error ? (
                        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-red-200 text-center">
                            <p className="font-semibold mb-2">Error Loading Score</p>
                            <p className="text-sm opacity-80">{error}</p>
                            <button
                                onClick={() => window.location.reload()}
                                className="mt-4 text-xs bg-red-500/20 hover:bg-red-500/30 px-3 py-1 rounded transition-colors"
                            >
                                Reload Page
                            </button>
                        </div>
                    ) : scoreData ? (
                        <ScoreDisplay data={scoreData} />
                    ) : (
                        <div className="glass-card h-64 rounded-2xl animate-pulse flex items-center justify-center text-gray-500">
                            Loading Score...
                        </div>
                    )}

                    {/* Helius Portfolio Integration */}
                    <WalletPortfolio address={activeAddress} />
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

export default function DashboardPage() {
    return (
        <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center text-white">Loading...</div>}>
            <DashboardContent />
        </Suspense>
    )
}
