import { ScoreData, getTier } from './tiers';

// Mock function for now, will replace with real API call if keys are provided
export const getFairScore = async (walletAddress: string): Promise<ScoreData> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Deterministic mock based on address char code to allow testing different tiers
    // This helps in verify behavior without needing specific wallets
    // You can tweak this logic or hardcode for demo purposes
    const lastChar = walletAddress.charCodeAt(walletAddress.length - 1);
    let score = 100; // Default Bronze

    // Simple heuristic for demo:
    // Ends with even number char code -> High score
    // Ends with odd -> Low score
    // We can also use specific address checks if needed.

    if (lastChar % 5 === 0) score = 900; // Platinum
    else if (lastChar % 5 === 1) score = 700; // Gold
    else if (lastChar % 5 === 2) score = 400; // Silver
    else score = 150; // Bronze

    return {
        fairScore: score,
        walletScore: Math.floor(score * 0.6),
        socialScore: Math.floor(score * 0.4),
        tier: getTier(score),
    };
};
