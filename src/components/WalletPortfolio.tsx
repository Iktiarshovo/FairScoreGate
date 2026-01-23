'use client';
import { useEffect, useState } from 'react';
import { Wallet, History, ArrowUpRight, ArrowDownLeft, Coins } from 'lucide-react';

interface Token {
    mint: string;
    amount: number;
    decimals: number;
    tokenAccount: string;
}

interface Transaction {
    signature: string;
    timestamp: number;
    type: string;
    description?: string;
    fee: number;
    status: string; // "Success" | "Error"
}

interface PortfolioData {
    nativeBalance: number;
    tokens: Token[];
    transactions: Transaction[];
}

export default function WalletPortfolio({ address }: { address: string }) {
    const [data, setData] = useState<PortfolioData | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'tokens' | 'activity'>('tokens');

    useEffect(() => {
        if (address) {
            setLoading(true);
            fetch(`/api/portfolio?wallet=${address}`)
                .then(res => res.json())
                .then(setData)
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [address]);

    if (loading) {
        return (
            <div className="glass-card p-6 rounded-2xl animate-pulse">
                <div className="h-6 w-32 bg-white/10 rounded mb-4"></div>
                <div className="h-10 w-full bg-white/5 rounded mb-4"></div>
                <div className="h-20 w-full bg-white/5 rounded"></div>
            </div>
        );
    }

    if (!data) return null;

    const solBalance = (data.nativeBalance / 1000000000).toFixed(4);

    return (
        <div className="glass-card p-6 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                    <Wallet className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-white">Wallet Portfolio</h2>
            </div>

            {/* Total Balance (Proxy as SOL for now) */}
            <div className="mb-8">
                <p className="text-gray-400 text-sm mb-1">Native Balance</p>
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white">{solBalance}</span>
                    <span className="text-indigo-400 font-semibold">SOL</span>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-white/10 mb-4">
                <button
                    onClick={() => setActiveTab('tokens')}
                    className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'tokens' ? 'text-white border-b-2 border-indigo-500' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    Tokens ({data.tokens.length})
                </button>
                <button
                    onClick={() => setActiveTab('activity')}
                    className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'activity' ? 'text-white border-b-2 border-indigo-500' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    Recent Activity
                </button>
            </div>

            {/* Content */}
            <div className="h-64 overflow-y-auto pr-2 custom-scrollbar">
                {activeTab === 'tokens' ? (
                    <div className="space-y-3">
                        {data.tokens.length === 0 && (
                            <p className="text-gray-500 text-sm text-center py-4">No SPL tokens found.</p>
                        )}
                        {data.tokens.map((token, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                                        <Coins className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-white text-sm font-mono" title={token.mint}>
                                            {token.mint.slice(0, 4)}...{token.mint.slice(-4)}
                                        </p>
                                        <p className="text-xs text-gray-500">SPL Token</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-white font-medium">
                                        {(token.amount / Math.pow(10, token.decimals)).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-3">
                        {data.transactions.length === 0 && (
                            <p className="text-gray-500 text-sm text-center py-4">No recent transactions.</p>
                        )}
                        {data.transactions.slice(0, 10).map((tx, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${tx.type === 'TRANSFER' ? 'bg-blue-500/10 text-blue-400' :
                                            tx.type === 'SWAP' ? 'bg-purple-500/10 text-purple-400' :
                                                'bg-gray-500/10 text-gray-400'
                                        }`}>
                                        {tx.type === 'TRANSFER' ? <ArrowUpRight className="w-4 h-4" /> :
                                            <History className="w-4 h-4" />}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="text-white text-sm truncate w-32" title={tx.description || tx.type}>
                                            {tx.description || tx.type}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {new Date(tx.timestamp * 1000).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <a
                                        href={`https://solscan.io/tx/${tx.signature}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs text-indigo-400 hover:text-indigo-300"
                                    >
                                        View
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
