import GatedContent from '@/components/GatedContent';
import { Crown } from 'lucide-react';

export default function PremiumPage() {
    return (
        <div className="max-w-4xl mx-auto py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white">Premium Vault</h1>
                <p className="text-gray-400">Restricted access area for Gold tier and above.</p>
            </div>

            <GatedContent requiredTier="gold">
                <div className="glass-card p-8 rounded-2xl border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 to-transparent relative overflow-hidden">
                    {/* Decorative glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 blur-[100px] pointer-events-none" />

                    <div className="flex items-center gap-4 mb-8 relative z-10">
                        <div className="p-3 bg-yellow-500/20 rounded-xl text-yellow-500 border border-yellow-500/20">
                            <Crown className="w-8 h-8" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">Gold Tier Alpha</h2>
                            <p className="text-yellow-200/60">Exclusive content for high-reputation holders</p>
                        </div>
                    </div>

                    <div className="space-y-6 text-gray-300 relative z-10">
                        <p className="text-lg leading-relaxed">
                            Welcome to the inner circle. Your consistent contribution to the ecosystem has granted you access to our most valuable resources.
                        </p>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="p-4 bg-black/20 rounded-lg border border-white/5">
                                <h3 className="font-semibold text-white mb-2">Market Signals</h3>
                                <p className="text-sm text-gray-400">Real-time whale wallet tracking and movement alerts.</p>
                            </div>
                            <div className="p-4 bg-black/20 rounded-lg border border-white/5">
                                <h3 className="font-semibold text-white mb-2">Governance Power</h3>
                                <p className="text-sm text-gray-400">Direct voting rights on protocol upgrades and treasury.</p>
                            </div>
                        </div>

                        <div className="mt-8 p-6 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-between">
                            <div>
                                <div className="text-xs text-green-400 uppercase tracking-widest font-bold mb-1">Pending reward</div>
                                <div className="text-2xl font-mono text-white">$FAIR_DROP</div>
                            </div>
                            <div className="text-3xl font-bold text-green-400">450.00</div>
                        </div>
                    </div>
                </div>
            </GatedContent>
        </div>
    );
}
