# FairScore Gate 🛡️

A FairScale-powered dApp that gates content based on your on-chain reputation on Solana.
Built extensively for the **FairScale Bounty**, showcasing a full integration of the FairScale Reputation API.

## 🌐 Live Demo
**[https://fair-score-gate.vercel.app/](https://fair-score-gate.vercel.app/)**

## ✨ Features
- 🔗 **Connect Wallet**: Supports Phantom, Solflare, and Backpack wallets
- 📊 **Real-time FairScore**: Fetches live reputation scores using the FairScale Beta API
- 🔍 **Search Any Wallet**: Analyze the reputation of any Solana address without connecting
- 🔒 **Tiered Access**: Bronze, Silver, Gold, Platinum tiers with different privileges
- 💎 **Premium Content**: Exclusive areas for high-reputation users
- 🛡️ **Rate Limiting**: Built-in protection against API abuse (10 req/min limit)
- 🎨 **Visual Badges**: Clear UI explaining why access is granted/denied

## 🛠️ Tech Stack
- Next.js 16 (App Router with Turbopack)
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

3. Configure Environment Variables:
Create a `.env.local` file in the root directory:
```bash
# FairScale API Configuration
NEXT_PUBLIC_FAIRSCALE_API_KEY=your_fairscale_api_key_here

# Rate Limiting Configuration
# Maximum requests per minute per wallet
NEXT_PUBLIC_RATE_LIMIT_MAX_REQUESTS=10
# Rate limit window in milliseconds (1 minute = 60000ms)
NEXT_PUBLIC_RATE_LIMIT_WINDOW=60000
```
*(Note: `.env*` files are gitignored for security)*

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔌 FairScale Integration

### Implementation
The app relies on the **FairScale Beta API** to fetch user reputation.

**Security & Proxy:**
To solve CORS issues and protect the API Key, request are proxied through a specific Next.js API Route (`src/app/api/fairscore/route.ts`). The frontend never calls the external API directly.

**API Logic** (`src/lib/fairscale.ts`):
- Checks client-side rate limits
- Calls local proxy `/api/fairscore?wallet={address}`
- Handles **404 Not Found** gracefully (New/Empty wallets = Score 0)
- Returns structured `ScoreData` for the UI

### Tier System (`src/lib/tiers.ts`):
| Tier | Min Score | Access Level |
|------|-----------|--------------|
| 🥉 Bronze | 0 | Community forums, public channels |
| 🥈 Silver | 300 | Early mint notifications |
| 🥇 Gold | 600 | Premium alpha, market analysis |
| 🏅 Platinum | 850 | Whale lounge, founder access |

## 📁 Project Structure
```
src/
├── app/
│   ├── api/             # API Proxy Routes
│   │   └── fairscore/   # Handles secure API calls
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
│   ├── fairscale.ts     # Client-side API integration wrapper
│   ├── rateLimit.ts     # Request limiting logic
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

## 📝 Note on Submission
> ✅ **Ready for Bounty:** This project successfully integrates the real FairScale API, handles edge cases (like new wallets), and implements necessary security measures (Proxy/Rate-limiting).

## 🔗 Links
- **Live Demo**: [https://fair-score-gate.vercel.app/](https://fair-score-gate.vercel.app/)
- **GitHub**: [https://github.com/Iktiarshovo/FairScoreGate](https://github.com/Iktiarshovo/FairScoreGate)
- **FairScale**: [https://app.fairscale.xyz](https://app.fairscale.xyz)

## 📄 License
MIT License

---

Built for **FairScale Bounty** 🚀
