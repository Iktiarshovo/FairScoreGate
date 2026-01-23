import { NextResponse } from 'next/server';

// Server-side environment variable
const API_KEY = process.env.NEXT_PUBLIC_FAIRSCALE_API_KEY || process.env.FAIRSCALE_API_KEY;
const API_URL = 'https://api.fairscale.xyz/score'; // Removed /v1

// Helper to determine tier from score
function getTierFromScore(score: number): string {
    if (score >= 850) return 'platinum';
    if (score >= 600) return 'gold';
    if (score >= 300) return 'silver';
    return 'bronze';
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const wallet = searchParams.get('wallet');

    if (!wallet) {
        return NextResponse.json({ error: 'Wallet address required' }, { status: 400 });
    }

    if (!API_KEY) {
        return NextResponse.json({ error: 'Server configuration error: Missing API Key' }, { status: 500 });
    }

    try {
        const response = await fetch(`${API_URL}?wallet=${wallet}`, {
            headers: {
                'fairkey': API_KEY,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            // Handle 404 (Wallet not found) as a new user with 0 score
            if (response.status === 404) {
                return NextResponse.json({
                    fairScore: 0,
                    walletScore: 0,
                    socialScore: 0,
                    tier: 'bronze'
                });
            }

            return NextResponse.json(
                { error: `Upstream API error: ${response.statusText}` },
                { status: response.status }
            );
        }

        const data = await response.json();

        // Map API response to camelCase for frontend
        // API returns: fairscore (lowercase), fair_score (snake), or fairScore (camel)
        const rawScore = data.fairscore || data.fair_score || data.fairScore || 0;
        const fairScore = Math.round(typeof rawScore === 'number' ? rawScore : 0);
        const walletScore = Math.round(data.wallet_score || data.walletScore || Math.floor(fairScore * 0.6));
        const socialScore = Math.round(data.social_score || data.socialScore || 0);

        return NextResponse.json({
            fairScore,
            walletScore,
            socialScore,
            tier: getTierFromScore(fairScore),
            // Include raw data for debugging/display
            rawData: data
        });

    } catch (error) {
        console.error('Proxy Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error during proxied fetch' },
            { status: 500 }
        );
    }
}

