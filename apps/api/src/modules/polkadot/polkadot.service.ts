/**
 * Safdo Crypto Shield - Polkadot RPC Service
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Injectable, OnModuleInit } from '@nestjs/common';
import { ApiPromise, WsProvider } from '@polkadot/api';

@Injectable()
export class PolkadotService implements OnModuleInit {
    private apis: Map<string, ApiPromise> = new Map();

    async onModuleInit() {
        // Connect to default Polkadot endpoint
        await this.connectToNetwork('polkadot', 'wss://rpc.polkadot.io');
    }

    /**
     * Connect to a Polkadot network
     */
    async connectToNetwork(name: string, endpoint: string): Promise<ApiPromise> {
        const wsProvider = new WsProvider(endpoint);
        const api = await ApiPromise.create({ provider: wsProvider });
        await api.isReady;

        this.apis.set(name, api);
        console.log(`✅ Connected to ${name} network`);

        return api;
    }

    /**
     * Get API instance for a network
     */
    getApi(network: string): ApiPromise | undefined {
        return this.apis.get(network);
    }

    /**
     * Get account balance
     */
    async getBalance(network: string, address: string): Promise<string> {
        const api = this.getApi(network);
        if (!api) throw new Error(`Not connected to ${network}`);

        const { data: balance } = await api.query.system.account(address);
        return balance.free.toString();
    }

    /**
     * Get latest block number
     */
    async getLatestBlock(network: string): Promise<number> {
        const api = this.getApi(network);
        if (!api) throw new Error(`Not connected to ${network}`);

        const header = await api.rpc.chain.getHeader();
        return header.number.toNumber();
    }

    /**
     * Check network health
     */
    async getNetworkHealth(network: string) {
        const api = this.getApi(network);
        if (!api) {
            return { status: 'disconnected', latency: -1 };
        }

        const startTime = Date.now();
        await api.rpc.system.health();
        const latency = Date.now() - startTime;

        return {
            status: 'connected',
            latency,
            blockNumber: await this.getLatestBlock(network),
        };
    }
}
