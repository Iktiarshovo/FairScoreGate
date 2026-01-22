# Architecture Overview 🏗️

## System Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         FairScore Gate                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────────┐   │
│  │   Browser   │───▶│  Next.js App │───▶│  FairScale API   │   │
│  │  (User)     │    │  (Frontend)  │    │  (Mock/Real)     │   │
│  └─────────────┘    └──────────────┘    └──────────────────┘   │
│         │                  │                     │              │
│         ▼                  ▼                     ▼              │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────────┐   │
│  │   Wallet    │    │   Solana     │    │   Score Data     │   │
│  │  Extension  │◀──▶│   Network    │    │   + Tier         │   │
│  │ (Phantom/   │    │  (Devnet)    │    │                  │   │
│  │  Solflare)  │    └──────────────┘    └──────────────────┘   │
│  └─────────────┘                                                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

```
1. User visits app
        │
        ▼
2. Clicks "Select Wallet"
        │
        ▼
3. Wallet popup appears (Phantom/Solflare/Backpack)
        │
        ▼
4. User approves connection (READ-ONLY)
        │
        ▼
5. App receives PUBLIC wallet address
        │
        ▼
6. App calls getFairScore(walletAddress)
        │
        ▼
7. FairScale API returns score data:
   {
     fairScore: 700,
     walletScore: 420,
     socialScore: 280,
     tier: "gold"
   }
        │
        ▼
8. UI renders based on tier:
   - Dashboard shows score breakdown
   - Gated content checks user tier
   - Access granted/denied with visual feedback
```

## Component Architecture

```
src/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   │   └── WalletContextProvider # Wraps entire app
│   │       └── Header           # Logo + WalletConnect
│   │       └── {children}       # Page content
│   │       └── Footer
│   │
│   ├── page.tsx                 # Homepage
│   │   └── Hero Section
│   │   └── Feature Cards
│   │   └── CTA Button
│   │
│   ├── dashboard/page.tsx       # User Dashboard
│   │   └── Back Button
│   │   └── ScoreDisplay         # Score card with breakdown
│   │   └── Tier Cards           # Available content tiers
│   │
│   └── premium/page.tsx         # Gated Premium Area
│       └── GatedContent         # Checks tier before render
│           └── Premium Features (if allowed)
│           └── Access Denied (if not allowed)
│
├── components/
│   ├── GatedContent.tsx         # HOC for tier-based gating
│   ├── ScoreDisplay.tsx         # Visual score breakdown
│   ├── TierBadge.tsx            # Colored tier indicators
│   └── WalletConnect.tsx        # Wallet button wrapper
│
├── lib/
│   ├── fairscale.ts             # FairScale API integration
│   │   └── getFairScore()       # Fetches user reputation
│   │
│   └── tiers.ts                 # Tier logic
│       └── TIERS                # Threshold constants
│       └── getTier()            # Score → Tier mapping
│       └── ScoreData            # TypeScript interface
│
└── providers/
    └── WalletContextProvider.tsx
        └── ConnectionProvider   # Solana RPC connection
        └── WalletProvider       # Wallet adapters
        └── WalletModalProvider  # Connect modal UI
```

## Key Components

### 1. GatedContent Component
Controls access based on user's tier:
```tsx
<GatedContent requiredTier="gold">
  {/* Only shown to Gold+ users */}
  <PremiumFeature />
</GatedContent>
```

### 2. ScoreDisplay Component
Shows FairScore with visual breakdown:
- Total FairScore (0-1000)
- Wallet Score (60% weight)
- Social Score (40% weight)
- Current Tier Badge

### 3. TierBadge Component
Color-coded tier indicators:
- 🥉 Bronze: Orange
- 🥈 Silver: Slate
- 🥇 Gold: Yellow
- 🏅 Platinum: Cyan

## Security Considerations

| Aspect | Implementation |
|--------|----------------|
| Wallet Connection | Read-only (no transaction signing) |
| Private Keys | Never leave wallet extension |
| API Calls | Server-side when using real API |
| Data Display | Client-side rendering |

## Tech Stack Details

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | Next.js 14 | React framework with App Router |
| Styling | Tailwind CSS v4 | Utility-first CSS |
| Wallet | Solana Wallet Adapter | Multi-wallet support |
| Icons | Lucide React | Modern icon library |
| Network | Solana Devnet | Development blockchain |
| Hosting | Vercel | Automatic deployments |

---

> **Note**: Currently using mock FairScale data. Real API integration pending API key receipt.
