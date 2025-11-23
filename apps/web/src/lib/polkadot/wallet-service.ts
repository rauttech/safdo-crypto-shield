/**
 * Safdo Crypto Shield - Polkadot Wallet Connection Service
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 * 
 * @author Deepak Raghunath Raut
 */

'use client';

import { ApiPromise, WsProvider } from '@polkadot/api';
import { web3Accounts, web3Enable, web3FromAddress } from '@polkadot/extension-dapp';
import type { InjectedAccountWithMeta } from '@polkadot/extension-inject/types';

export class PolkadotWalletService {
    private api: ApiPromise | null = null;
    private selectedAccount: InjectedAccountWithMeta | null = null;

    /**
     * Connect to Polkadot.js extension
     */
    async connectWallet(): Promise<InjectedAccountWithMeta[]> {
        try {
            // Enable extension
            const extensions = await web3Enable('Safdo Crypto Shield');

            if (extensions.length === 0) {
                throw new Error('No Polkadot extension found. Please install Polkadot.js');
            }

            // Get all accounts
            const accounts = await web3Accounts();

            if (accounts.length === 0) {
                throw new Error('No accounts found in extension');
            }

            return accounts;
        } catch (error) {
            console.error('Wallet connection failed:', error);
            throw error;
        }
    }

    /**
     * Select account for transactions
     */
    selectAccount(account: InjectedAccountWithMeta) {
        this.selectedAccount = account;
    }

    /**
     * Get selected account
     */
    getSelectedAccount(): InjectedAccountWithMeta | null {
        return this.selectedAccount;
    }

    /**
     * Connect to Polkadot network
     */
    async connectToNetwork(endpoint: string = 'wss://rpc.polkadot.io'): Promise<ApiPromise> {
        try {
            const wsProvider = new WsProvider(endpoint);
            this.api = await ApiPromise.create({ provider: wsProvider });

            await this.api.isReady;

            console.log('Connected to Polkadot network:', endpoint);
            return this.api;
        } catch (error) {
            console.error('Network connection failed:', error);
            throw error;
        }
    }

    /**
     * Get account balance
     */
    async getBalance(address: string): Promise<string> {
        if (!this.api) {
            throw new Error('Not connected to network');
        }

        try {
            const account = await this.api.query.system.account(address);
            // @ts-expect-error - Polkadot API types are complex
            return account.data.free.toString();
        } catch (error) {
            console.error('Failed to get balance:', error);
            throw error;
        }
    }

    /**
     * Subscribe to new blocks
     */
    async subscribeToBlocks(callback: (blockNumber: number) => void) {
        if (!this.api) {
            throw new Error('Not connected to network');
        }

        return this.api.rpc.chain.subscribeNewHeads((header) => {
            callback(header.number.toNumber());
        });
    }

    /**
     * Subscribe to account transactions
     */
    async subscribeToTransactions(address: string, callback: (tx: any) => void) {
        if (!this.api) {
            throw new Error('Not connected to network');
        }

        return this.api.query.system.events((events) => {
            events.forEach((record) => {
                const { event } = record;

                if (event.section === 'balances' && event.method === 'Transfer') {
                    const [from, to, amount] = event.data;

                    if (from.toString() === address || to.toString() === address) {
                        callback({
                            from: from.toString(),
                            to: to.toString(),
                            amount: amount.toString(),
                            timestamp: new Date(),
                        });
                    }
                }
            });
        });
    }

    /**
     * Sign message with selected account
     */
    async signMessage(message: string): Promise<{ signature: string }> {
        if (!this.selectedAccount) {
            throw new Error('No account selected');
        }

        try {
            const injector = await web3FromAddress(this.selectedAccount.address);
            const signRaw = injector?.signer?.signRaw;

            if (!signRaw) {
                throw new Error('Signer not available');
            }

            const { signature } = await signRaw({
                address: this.selectedAccount.address,
                data: message,
                type: 'bytes',
            });

            return { signature };
        } catch (error) {
            console.error('Message signing failed:', error);
            throw error;
        }
    }

    /**
     * Disconnect from network
     */
    async disconnect() {
        if (this.api) {
            await this.api.disconnect();
            this.api = null;
        }
        this.selectedAccount = null;
    }
}

// Export singleton instance
export const polkadotWallet = new PolkadotWalletService();
