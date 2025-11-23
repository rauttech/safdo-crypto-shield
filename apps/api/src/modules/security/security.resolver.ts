/**
 * Safdo Crypto Shield - Security GraphQL Resolver
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Resolver, Mutation, Query, Args, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { SecurityService } from './security.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Resolver()
export class SecurityResolver {
    constructor(private securityService: SecurityService) { }

    @Mutation(() => SecurityScan)
    @UseGuards(JwtAuthGuard)
    async initiateSecurityScan(
        @Args('contractAddress') contractAddress: string,
        @Args('chain') chain: string,
        @Args('contractCode', { nullable: true }) contractCode: string,
        @Context() context: any,
    ) {
        return this.securityService.initiateSecurityScan(
            context.req.user.id,
            contractAddress,
            chain,
            contractCode,
        );
    }

    @Query(() => SecurityScan)
    @UseGuards(JwtAuthGuard)
    async getScanResults(@Args('scanId') scanId: string) {
        return this.securityService.getScanResults(scanId);
    }

    @Query(() => [SecurityScan])
    @UseGuards(JwtAuthGuard)
    async getMyScans(@Context() context: any) {
        return this.securityService.getUserScans(context.req.user.id);
    }
}

// GraphQL Type Definitions
class SecurityScan {
    id: string;
    contractAddress: string;
    chain: string;
    status: string;
    riskScore?: number;
    findings?: any;
    createdAt: Date;
    completedAt?: Date;
}
