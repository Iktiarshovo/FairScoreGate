

import { ScoreData, getTier } from './tiers';
import { checkRateLimit } from './rateLimit';

const API_KEY = process.env.NEXT_PUBLIC_FAIRSCALE_API_KEY;
// Using the endpoint from documentation/README
const API_URL = 'https://api.fairscale.xyz/v1/score';

// Mock generator for fallback/no-key scenarios
const getMockScore = async (walletAddress: string): Promise<ScoreData> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const lastChar = walletAddress.charCodeAt(walletAddress.length - 1);
    let score = 100;
    if (lastChar % 5 === 0) score = 900;
    else if (lastChar % 5 === 1) score = 700;
    else if (lastChar % 5 === 2) score = 400;
    else score = 150;

    return {
        fairScore: score,
        walletScore: Math.floor(score * 0.6),
        socialScore: Math.floor(score * 0.4),
        tier: getTier(score),
    };
};

export const getFairScore = async (walletAddress: string): Promise<ScoreData> => {
    // 1. Client-side Rate Option
    const { allowed, resetIn } = checkRateLimit(walletAddress);
    if (!allowed) {
        throw new Error(`Rate limit exceeded. Please retry in ${Math.ceil(resetIn / 1000)}s`);
    }

    try {
        // 3. Call internal Proxy API to bypass CORS
        const response = await fetch(`/api/fairscore?wallet=${walletAddress}`, {
            headers: { 'Content-Type': 'application/json' }
        });

        if (!response.ok) {
            console.warn(`FairScale API returned ${response.status}, falling back to mock.`);
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();

        // Ensure we handle the response format correctly
        // Assuming response structure matches required fields or we map them
        // Added safety checks for all fields
        const score = typeof data.fairScore === 'number' ? data.fairScore : 0;
        const walletScore = typeof data.walletScore === 'number' ? data.walletScore : Math.floor(score * 0.6);
        const socialScore = typeof data.socialScore === 'number' ? data.socialScore : Math.floor(score * 0.4);

        return {
            fairScore: score,
            walletScore: walletScore,
            socialScore: socialScore,
            tier: getTier(score),
        };

    } catch (error) {
        console.error('FairScale API Fetch Error:', error);
        throw error;
    }
};
