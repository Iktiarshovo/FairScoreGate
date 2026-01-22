# FairScore Gate 🛡️

A FairScale-powered dApp that gates content based on your on-chain reputation on Solana.

## 🌐 Live Demo
**[https://fair-score-gate.vercel.app/](https://fair-score-gate.vercel.app/)**

## ✨ Features
- 🔗 **Connect Wallet**: Supports Phantom, Solflare, and Backpack wallets
- 📊 **FairScore Display**: Shows your reputation score with visual breakdown
- 🔒 **Tiered Access**: Bronze, Silver, Gold, Platinum tiers with different privileges
- 💎 **Premium Content**: Exclusive areas for high-reputation users
- 🎨 **Visual Badges**: Clear UI explaining why access is granted/denied

## 🛠️ Tech Stack
- Next.js 14 (App Router with Turbopack)
- Tailwind CSS v4
- Solana Wallet Adapter (Phantom, Solflare, Backpack)
- TypeScript
- Lucide React Icons

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- A Solana wallet (Phantom, Solflare, or Backpack)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Iktiarshovo/FairScoreGate.git
cd FairScoreGate
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔌 FairScale Integration

### Current Implementation (Mock Data)
The app currently uses **mocked FairScore data** for demonstration purposes. API key has been requested via the FairScale form and will be integrated once received.

**Mock Logic** (`src/lib/fairscale.ts`):
```typescript
// Score is determined by wallet address for demo purposes
// This will be replaced with real FairScale API call
const getFairScore = async (walletAddress: string) => {
    // Simulates API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Returns score based on address hash for consistent demo
    return {
        fairScore: 700,      // Total score
        walletScore: 420,    // 60% - On-chain activity
        socialScore: 280,    // 40% - Social signals
        tier: 'gold'
    };
};
```

### Tier System (`src/lib/tiers.ts`):
| Tier | Min Score | Access Level |
|------|-----------|--------------|
| 🥉 Bronze | 0 | Community forums, public channels |
| 🥈 Silver | 300 | Early mint notifications |
| 🥇 Gold | 600 | Premium alpha, market analysis |
| 🏅 Platinum | 850 | Whale lounge, founder access |

### Future API Integration
Once API key is received, the mock function will be replaced with:
```typescript
const getFairScore = async (walletAddress: string) => {
    const response = await fetch(
        `https://api.fairscale.xyz/v1/score/${walletAddress}`,
        {
            headers: {
                'Authorization': `Bearer ${process.env.FAIRSCALE_API_KEY}`
            }
        }
    );
    return response.json();
};
```

## 📁 Project Structure
```
src/
├── app/
│   ├── layout.tsx       # Root layout with wallet provider
│   ├── page.tsx         # Homepage with hero section
│   ├── dashboard/       # User dashboard with score display
│   └── premium/         # Gated premium content area
├── components/
│   ├── GatedContent.tsx # Tier-based access control component
│   ├── ScoreDisplay.tsx # Visual score card with breakdown
│   ├── TierBadge.tsx    # Colored tier badges
│   └── WalletConnect.tsx# Wallet connection button
├── lib/
│   ├── fairscale.ts     # FairScale API integration (currently mocked)
│   └── tiers.ts         # Tier definitions and helper functions
└── providers/
    └── WalletContextProvider.tsx  # Solana wallet configuration
```

## 🎯 Use Case: FairScore Gated Access

This dApp demonstrates how FairScale can power trust-based access control:

1. **User connects wallet** → Public address is read (read-only, safe)
2. **FairScore is fetched** → Reputation score calculated from on-chain data
3. **Tier is determined** → Score maps to Bronze/Silver/Gold/Platinum
4. **Content is gated** → UI shows what's accessible and why

### Real-World Applications:
- 🎨 NFT mints with reputation-based allowlists
- 💰 DeFi protocols with tiered borrowing limits
- 🎮 Gaming with reputation-based rewards
- 🏪 Marketplaces with trusted seller badges

## 📝 Note on Data
> ⚠️ **Currently using mock data.** FairScale API key has been requested and will be integrated upon receipt. The mock implementation demonstrates the full user flow and integration pattern.

## 🔗 Links
- **Live Demo**: [https://fair-score-gate.vercel.app/](https://fair-score-gate.vercel.app/)
- **GitHub**: [https://github.com/Iktiarshovo/FairScoreGate](https://github.com/Iktiarshovo/FairScoreGate)
- **FairScale**: [https://app.fairscale.xyz](https://app.fairscale.xyz)

## 📄 License
MIT License

---

Built for **FairScale Bounty** 🚀
