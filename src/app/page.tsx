'use client';
import { useWallet } from '@solana/wallet-adapter-react';
import { ArrowRight, ShieldCheck, Zap, Lock } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Home() {
  const { connected } = useWallet();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8 max-w-4xl mx-auto">

      <div className="space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-4">
          <Zap className="w-4 h-4 fill-indigo-500/50" />
          <span>FairScale Reputation System</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          Access the Future with <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Your On-Chain Score
          </span>
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Unlock exclusive content, tiered rewards, and premium features based on your verifiable on-chain reputation.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 w-full mt-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
        {[
          { icon: ShieldCheck, title: "Verify Reputation", desc: "Connect your wallet to instantly calculate your FairScore based on activity." },
          { icon: Lock, title: "Tiered Access", desc: "Gain automatic access to Bronze, Silver, Gold, or Platinum content." },
          { icon: Zap, title: "Instant Rewards", desc: "No sign-ups. Your wallet history is your passport." },
        ].map((item, i) => (
          <div key={i} className="glass-card p-6 rounded-2xl flex flex-col items-center text-center hover:bg-white/5 transition-colors">
            <item.icon className="w-10 h-10 text-indigo-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
            <p className="text-gray-400 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 animate-in zoom-in duration-500 delay-500">
        {mounted && connected ? (
          <Link
            href="/dashboard"
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 font-lg rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-700"
          >
            Go to Dashboard
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            <div className="absolute -inset-3 rounded-full bg-indigo-600/20 blur-lg group-hover:bg-indigo-600/40 transition-colors" />
          </Link>
        ) : (
          <div className="bg-white/5 border border-white/10 px-8 py-4 rounded-full text-gray-400 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            Connect Wallet above to get started
          </div>
        )}
      </div>
    </div>
  );
}
