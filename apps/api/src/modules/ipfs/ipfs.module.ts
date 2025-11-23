/**
 * Safdo Crypto Shield - IPFS Module
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Module } from '@nestjs/common';
import { IpfsService } from './ipfs.service';
import { IpfsResolver } from './ipfs.resolver';

@Module({
    providers: [IpfsService, IpfsResolver],
    exports: [IpfsService],
})
export class IpfsModule { }
