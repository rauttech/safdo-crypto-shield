/**
 * Safdo Crypto Shield - Polkadot Integration Module
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Module } from '@nestjs/common';
import { PolkadotService } from './polkadot.service';
import { PolkadotResolver } from './polkadot.resolver';

@Module({
    providers: [PolkadotService, PolkadotResolver],
    exports: [PolkadotService],
})
export class PolkadotModule { }
