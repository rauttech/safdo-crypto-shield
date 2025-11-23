/**
 * Safdo Crypto Shield - Authentication Service
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../common/prisma/prisma.service';
import { signatureVerify } from '@polkadot/util-crypto';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) { }

    /**
     * Verify wallet signature and create/login user
     */
    async verifyAndLogin(address: string, message: string, signature: string) {
        // Verify signature
        const { isValid } = signatureVerify(message, signature, address);

        if (!isValid) {
            throw new Error('Invalid signature');
        }

        // Find or create user
        let user = await this.prisma.user.findUnique({
            where: { walletAddress: address },
        });

        if (!user) {
            user = await this.prisma.user.create({
                data: { walletAddress: address },
            });
        }

        // Generate JWT
        const token = this.jwtService.sign({ sub: user.id, address: user.walletAddress });

        // Store session
        await this.prisma.session.create({
            data: {
                userId: user.id,
                token,
                expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
            },
        });

        return {
            user,
            token,
        };
    }

    /**
     * Validate JWT token
     */
    async validateToken(token: string) {
        const session = await this.prisma.session.findUnique({
            where: { token },
            include: { user: true },
        });

        if (!session || session.expiresAt < new Date()) {
            return null;
        }

        return session.user;
    }

    /**
     * Logout user
     */
    async logout(token: string) {
        await this.prisma.session.delete({
            where: { token },
        });
    }
}
