/**
 * Safdo Crypto Shield - Security Service
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { ContractScanner } from './contract-scanner.service';

@Injectable()
export class SecurityService {
    constructor(
        private prisma: PrismaService,
        private contractScanner: ContractScanner,
    ) { }

    /**
     * Initiate security scan for a contract
     */
    async initiateSecurityScan(
        userId: string,
        contractAddress: string,
        chain: string,
        contractCode?: string,
    ) {
        // Create scan record
        const scan = await this.prisma.securityScan.create({
            data: {
                userId,
                contractAddress,
                chain,
                status: 'IN_PROGRESS',
            },
        });

        // Perform scan asynchronously
        this.performScan(scan.id, contractCode || '').catch(err => {
            console.error('Scan failed:', err);
            this.prisma.securityScan.update({
                where: { id: scan.id },
                data: { status: 'FAILED' },
            });
        });

        return scan;
    }

    /**
     * Perform actual contract scan
     */
    private async performScan(scanId: string, contractCode: string) {
        // Scan contract
        const findings = await this.contractScanner.scanContract(contractCode);
        const riskScore = this.contractScanner.calculateRiskScore(findings);

        // Update scan with results
        await this.prisma.securityScan.update({
            where: { id: scanId },
            data: {
                status: 'COMPLETED',
                riskScore,
                findings: findings as any,
                completedAt: new Date(),
            },
        });
    }

    /**
     * Get scan results
     */
    async getScanResults(scanId: string) {
        return this.prisma.securityScan.findUnique({
            where: { id: scanId },
        });
    }

    /**
     * Get user's scan history
     */
    async getUserScans(userId: string) {
        return this.prisma.securityScan.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }
}
