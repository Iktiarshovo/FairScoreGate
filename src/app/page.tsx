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

      <div className="mt-12 animate-in zoom-in duration-500 delay-500 flex flex-col items-center gap-6 w-full max-w-md">
        {/* Search Input */}
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <ShieldCheck className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Paste any SOL wallet address..."
            className="block w-full pl-10 pr-24 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const val = e.currentTarget.value.trim();
                if (val) window.location.href = `/dashboard?address=${val}`;
              }
            }}
          />
          <div className="absolute inset-y-1 right-1">
            <button
              onClick={(e) => {
                const input = e.currentTarget.parentElement?.parentElement?.querySelector('input') as HTMLInputElement;
                if (input?.value) window.location.href = `/dashboard?address=${input.value.trim()}`;
              }}
              className="h-full px-4 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-full transition-colors"
            >
              Check
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span className="h-px w-12 bg-white/10"></span>
          <span>OR</span>
          <span className="h-px w-12 bg-white/10"></span>
        </div>

        {mounted && connected ? (
          <Link
            href="/dashboard"
            className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-indigo-600 font-lg rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-700 w-full"
          >
            My Dashboard
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <div className="text-gray-400 text-sm">
            Connect wallet or paste wallet address to view your own score
          </div>
        )}
      </div>
    </div>
  );
}
