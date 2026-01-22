'use client';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useState, useEffect } from 'react';

export default function WalletConnect() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="wallet-btn-container">
                <button
                    style={{
                        backgroundColor: '#4f46e5',
                        borderRadius: '9999px',
                        padding: '10px 20px',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    Select Wallet
                </button>
            </div>
        );
    }

    return (
        <div className="wallet-btn-container">
            <WalletMultiButton
                style={{
                    backgroundColor: '#4f46e5',
                    borderRadius: '9999px',
                    padding: '10px 20px',
                    fontSize: '14px',
                    fontWeight: '600'
                }}
            />
        </div>
    );
}
