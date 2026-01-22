export type Tier = 'bronze' | 'silver' | 'gold' | 'platinum';

export interface ScoreData {
  fairScore: number;
  walletScore: number;
  socialScore: number;
  tier: Tier;
}

export const TIERS = {
  BRONZE: 0,
  SILVER: 300,
  GOLD: 600,
  PLATINUM: 850,
};

export const getTier = (score: number): Tier => {
  if (score >= TIERS.PLATINUM) return 'platinum';
  if (score >= TIERS.GOLD) return 'gold';
  if (score >= TIERS.SILVER) return 'silver';
  return 'bronze';
};
