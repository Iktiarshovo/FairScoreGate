import { Tier } from '@/lib/tiers';
import { clsx } from 'clsx';
import { Shield, Sparkles, Gem, Crown } from 'lucide-react';

export function TierBadge({ tier, className }: { tier: Tier; className?: string }) {
    const stylesKey: Record<Tier, string> = {
        bronze: 'bg-orange-900/40 text-orange-200 border-orange-700/50',
        silver: 'bg-slate-400/30 text-slate-100 border-slate-400/50',
        gold: 'bg-yellow-500/30 text-yellow-200 border-yellow-500/50',
        platinum: 'bg-cyan-500/30 text-cyan-200 border-cyan-400/50',
    };

    const icons: Record<Tier, typeof Shield> = {
        bronze: Shield,
        silver: Sparkles,
        gold: Gem,
        platinum: Crown,
    };

    const Icon = icons[tier];

    return (
        <div className={clsx(
            'inline-flex items-center gap-2 px-3 py-1 rounded-full border backdrop-blur-sm transition-all duration-300 hover:scale-105',
            stylesKey[tier],
            className
        )}>
            <Icon className="w-4 h-4" />
            <span className="uppercase text-xs font-bold tracking-wider">{tier}</span>
        </div>
    );
}
