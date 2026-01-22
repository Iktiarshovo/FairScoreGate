'use client';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export default function WalletConnect() {
    return (
        <div className="wallet-btn-container">
            <WalletMultiButton style={{ backgroundColor: '#4f46e5', borderRadius: '8px' }} />
        </div>
    );
}
