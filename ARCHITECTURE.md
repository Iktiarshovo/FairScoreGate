# Architecture

## Overview
The app uses a client-side wallet connection to fetch the user's public key. This key is sent to the FairScale API (mocked in `lib/fairscale.ts`) to retrieve a `ScoreData` object containing:
- `fairScore`: Total score
- `tier`: Calculated tier (Bronze/Silver/Gold/Platinum)

## Auth Flow
1. User connects wallet via `WalletMultiButton`.
2. `WalletContextProvider` exposes the connection state.
3. Components like `GatedContent` listen to `publicKey`.
4. On change, `GatedContent` fetches user score.

## Directory Structure
- `app/`: Next.js pages and layout.
- `components/`: Reusable UI components.
  - `GatedContent.tsx`: Logic for checking tiers.
- `lib/`: Business logic.
  - `fairscore.ts`: API integration.
  - `tiers.ts`: Tier definitions.
