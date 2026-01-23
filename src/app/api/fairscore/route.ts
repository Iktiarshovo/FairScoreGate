import { NextResponse } from 'next/server';

// Server-side environment variable (no NEXT_PUBLIC necessary, but works with it too)
const API_KEY = process.env.NEXT_PUBLIC_FAIRSCALE_API_KEY || process.env.FAIRSCALE_API_KEY;
const API_URL = 'https://api.fairscale.xyz/v1/score';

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
        const response = await fetch(`${API_URL}/${wallet}`, {
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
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
        return NextResponse.json(data);

    } catch (error) {
        console.error('Proxy Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error during proxied fetch' },
            { status: 500 }
        );
    }
}
