// Shared Types and Constants for Safdo Shield
// Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.

export interface WalletAccount {
    address: string;
    meta: {
        name?: string;
        source?: string;
    };
}

export interface Transaction {
    hash: string;
    blockNumber: number;
    timestamp: number;
    from: string;
    to: string;
    amount: string;
    status: 'success' | 'failed' | 'pending';
}

export const APP_NAME = 'Safdo Crypto Shield';
export const POLKADOT_RPC = 'wss://rpc.polkadot.io';

export const SUPPORTED_WALLETS = [
    { id: 'polkadot-js', name: 'Polkadot.js', icon: '🟠' },
    { id: 'talisman', name: 'Talisman', icon: '🟣' },
    { id: 'subwallet-js', name: 'SubWallet', icon: '🔵' },
    { id: 'enkrypt', name: 'Enkrypt', icon: '🟢' },
];
