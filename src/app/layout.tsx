import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { WalletContextProvider } from "@/providers/WalletContextProvider";
import WalletConnect from "@/components/WalletConnect";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FairScore - Access Portal",
  description: "Unlock premium content with your on-chain reputation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <WalletContextProvider>
          <div className="min-h-screen flex flex-col relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20 pointer-events-none"></div>

            <header className="container mx-auto p-6 flex justify-between items-center relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
                  F
                </div>
                <div className="font-bold text-xl tracking-tight text-white">
                  Fair<span className="text-indigo-400">Score</span>
                </div>
              </div>
              <WalletConnect />
            </header>

            <main className="flex-grow container mx-auto p-6 relative z-10">
              {children}
            </main>

            <footer className="p-6 text-center text-gray-600 text-sm relative z-10">
              Built for FairScale Bounty match
            </footer>
          </div>
        </WalletContextProvider>
      </body>
    </html>
  );
}
