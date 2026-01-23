import { NextResponse } from 'next/server';

const HELIUS_API_KEY = process.env.HELIUS_API_KEY;
const HELIUS_BASE_URL = 'https://api.helius.xyz/v0/addresses';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const wallet = searchParams.get('wallet');

    if (!wallet) {
        return NextResponse.json({ error: 'Wallet address required' }, { status: 400 });
    }

    if (!HELIUS_API_KEY) {
        console.error('HELIUS_API_KEY is missing');
        // Return mostly empty data to not break UI, or error?
        // Let's return error so UI can show "Config Error"
        return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
    }

    try {
        // Fetch Balances and Transactions in parallel
        const [balancesRes, transactionsRes] = await Promise.all([
            fetch(`${HELIUS_BASE_URL}/${wallet}/balances?api-key=${HELIUS_API_KEY}`),
            fetch(`${HELIUS_BASE_URL}/${wallet}/transactions?api-key=${HELIUS_API_KEY}`)
        ]);

        let balances = { nativeBalance: 0, tokens: [] };
        let transactions = [];

        if (balancesRes.ok) {
            balances = await balancesRes.json();
        } else {
            console.error('Helius Balances Error:', balancesRes.statusText);
        }

        if (transactionsRes.ok) {
            transactions = await transactionsRes.json();
        } else {
            console.error('Helius Transactions Error:', transactionsRes.statusText);
        }

        return NextResponse.json({
            nativeBalance: balances.nativeBalance || 0,
            tokens: balances.tokens || [],
            transactions: transactions || []
        });

    } catch (error) {
        console.error('Portfolio Proxy Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch portfolio data' },
            { status: 500 }
        );
    }
}
