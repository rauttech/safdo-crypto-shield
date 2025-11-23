/**
 * Safdo Crypto Shield - Transaction Risk Scorer
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Injectable } from '@nestjs/common';

interface TransactionData {
    from: string;
    to: string;
    amount: string;
    gasPrice?: string;
}

@Injectable()
export class RiskScorer {

    /**
     * Calculate risk score for a transaction
     */
    async scoreTransaction(tx: TransactionData): Promise<number> {
        let riskScore = 0;

        // Check amount (high value transactions are riskier)
        const amount = parseFloat(tx.amount);
        if (amount > 100) {
            riskScore += 30;
        } else if (amount > 50) {
            riskScore += 15;
        }

        // Check if new address (would query database in production)
        const isNewAddress = await this.isNewAddress(tx.to);
        if (isNewAddress) {
            riskScore += 25;
        }

        // Check address reputation (would query database in production)
        const reputation = await this.getAddressReputation(tx.to);
        if (reputation < 30) {
            riskScore += 20;
        }

        // Normalize to 0-100
        return Math.min(riskScore, 100);
    }

    /**
     * Check if address is new
     */
    private async isNewAddress(address: string): Promise<boolean> {
        // In production, query address database
        // For now, return false
        return false;
    }

    /**
     * Get address reputation score
     */
    private async getAddressReputation(address: string): Promise<number> {
        // In production, query reputation database
        // Default to 50 (neutral)
        return 50;
    }

    /**
     * Get risk level label
     */
    getRiskLevel(score: number): 'SAFE' | 'LOW' | 'MEDIUM' | 'HIGH' {
        if (score < 25) return 'SAFE';
        if (score < 50) return 'LOW';
        if (score < 75) return 'MEDIUM';
        return 'HIGH';
    }
}
