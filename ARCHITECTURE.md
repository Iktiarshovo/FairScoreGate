# Architecture Overview 🏗️

## System Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           FairScore Gate                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────┐    ┌─────────┐ │
│  │   Browser   │───▶│ Next.js App  │───▶│  API Proxy   │───▶│ FairScale│ │
│  │  (User UI)  │    │ (Frontend)   │    │ (Serverless) │    │   API   │ │
│  └─────────────┘    └──────────────┘    └──────────────┘    └─────────┘ │
│         │                  │                     │                   │      │
│         ▼                  ▼                     │                   │      │
│  ┌─────────────┐    ┌──────────────┐             │                   │      │
│  │   Wallet    │    │   Solana     │             │                   │      │
│  │  Extension  │◀──▶│   Network    │             │                   │      │
│  │ (Phantom/   │    │  (Devnet)    │             │                   │      │
│  │  Solflare)  │    └──────────────┘             │                   │      │
│  └─────────────┘                                 ▼                   ▼      │
│                                                Secure           Reputation  │
│                                              API Key Storage       Score    │
└─────────────────────────────────────────────────────────────────────────┘
```

## Data Flow

```
1. User visits app OR searches address
        │
        ▼
2. App obtains wallet address (from Connect or Input)
        │
        ▼
3. Frontend calls internal Proxy: 
   GET /api/fairscore?wallet={address}
        │
        ▼
4. Proxy (Server-side) validates Request:
   - Checks Rate Limits (Optional server-side)
   - Attaches API Key (Bearer Token)
        │
        ▼
5. Proxy calls external FairScale API
        │
        ▼
6. FairScale API returns score data OR 404 (New User)
        │
        ▼
7. Proxy parses response:
   - If 200: Returns data
   - If 404: Returns { fairScore: 0, tier: 'bronze' }
        │
        ▼
8. UI renders based on tier:
   - Dashboard shows score breakdown
   - Gated content checks user tier
```

## Component Architecture

```
src/
│
├── app/                          # Next.js App Router
│   ├── api/fairscore/route.ts   # [NEW] API Proxy Route
│   ├── layout.tsx               # Root layout
│   │   └── WalletContextProvider # Wraps entire app
│   │       └── Header           # Logo + WalletConnect
│   │       └── {children}       # Page content
│   │       └── Footer
│   │
│   ├── page.tsx                 # Homepage
│   │   └── Hero Section
│   │   └── Search Input         # [NEW] Check any wallet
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
│   ├── fairscale.ts             # Client-side API integration
│   ├── rateLimit.ts             # [NEW] Rate limiting utility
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

## Security Considerations

| Aspect | Implementation |
|--------|----------------|
| **API Key Protection** | **Server-side Proxy**. Key never exposed to client. |
| **CORS** | Handled by Proxy. Browser calls same-origin `/api/...` |
| **Rate Limiting** | Client-side check + Server-side enforcement capable |
| **Wallet Connection** | Read-only (no transaction signing) |
| **Private Keys** | Never leave wallet extension |
| **Error Handling** | Graceful fallback for API errors/downtime |

## Tech Stack Details

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | Next.js 16 | React framework with App Router |
| Styling | Tailwind CSS v4 | Utility-first CSS |
| Wallet | Solana Wallet Adapter | Multi-wallet support |
| Icons | Lucide React | Modern icon library |
| Network | FairScale API (Beta) | Reputation Data Source |
| Hosting | Vercel | Automatic deployments |

---

> **Status**: Production Ready. Integrated with FairScale Beta API.
