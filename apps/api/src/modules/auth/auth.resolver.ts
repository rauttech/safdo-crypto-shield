/**
 * Safdo Crypto Shield - Authentication GraphQL Resolver
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Resolver, Mutation, Args, Query, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Resolver()
export class AuthResolver {
    constructor(private authService: AuthService) { }

    @Mutation(() => AuthPayload)
    async connectWallet(
        @Args('address') address: string,
        @Args('message') message: string,
        @Args('signature') signature: string,
    ) {
        return this.authService.verifyAndLogin(address, message, signature);
    }

    @Mutation(() => Boolean)
    @UseGuards(JwtAuthGuard)
    async logout(@Context() context: any) {
        const token = context.req.headers.authorization?.replace('Bearer ', '');
        await this.authService.logout(token);
        return true;
    }

    @Query(() => User)
    @UseGuards(JwtAuthGuard)
    async me(@Context() context: any) {
        return context.req.user;
    }
}

// GraphQL Type Definitions (would normally be in separate files)
class User {
    id: string;
    walletAddress: string;
    email?: string;
    createdAt: Date;
}

class AuthPayload {
    user: User;
    token: string;
}
