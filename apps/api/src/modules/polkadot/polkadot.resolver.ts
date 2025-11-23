/**
 * Safdo Crypto Shield - Polkadot GraphQL Resolver
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Resolver, Query, Args } from '@nestjs/graphql';
import { PolkadotService } from './polkadot.service';

@Resolver()
export class PolkadotResolver {
    constructor(private polkadotService: PolkadotService) { }

    @Query(() => String)
    async getBalance(
        @Args('network') network: string,
        @Args('address') address: string,
    ) {
        return this.polkadotService.getBalance(network, address);
    }

    @Query(() => NetworkHealth)
    async getNetworkHealth(@Args('network') network: string) {
        return this.polkadotService.getNetworkHealth(network);
    }
}

class NetworkHealth {
    status: string;
    latency: number;
    blockNumber?: number;
}
