/**
 * Safdo Crypto Shield - Security Scanning Module
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Module } from '@nestjs/common';
import { SecurityService } from './security.service';
import { SecurityResolver } from './security.resolver';
import { ContractScanner } from './contract-scanner.service';
import { RiskScorer } from './risk-scorer.service';
import { PrismaService } from '../../common/prisma/prisma.service';

@Module({
    providers: [SecurityService, SecurityResolver, ContractScanner, RiskScorer, PrismaService],
    exports: [SecurityService],
})
export class SecurityModule { }
