import { ScoreData } from '@/lib/tiers';
import { TierBadge } from './TierBadge';

export default function ScoreDisplay({ data }: { data: ScoreData }) {
    return (
        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 w-full max-w-sm shadow-xl hover:shadow-2xl transition-all duration-500">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-gray-400 text-sm font-medium mb-1">Your FairScore</h3>
                    <p className="text-5xl font-bold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
                        {data.fairScore}
                    </p>
                </div>
                <TierBadge tier={data.tier} />
            </div>

            <div className="space-y-4 mt-6">
                <div className="space-y-1">
                    <div className="flex justify-between text-xs uppercase tracking-wider font-semibold text-gray-500">
                        <span>Wallet Activity</span>
                        <span>{data.walletScore}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-indigo-500 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${Math.min((data.walletScore / 1000) * 100, 100)}%` }}
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <div className="flex justify-between text-xs uppercase tracking-wider font-semibold text-gray-500">
                        <span>Social Reputation</span>
                        <span>{data.socialScore}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-pink-500 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${Math.min((data.socialScore / 1000) * 100, 100)}%` }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
