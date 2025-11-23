/**
 * Safdo Crypto Shield - Smart Contract Scanner Service
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Injectable } from '@nestjs/common';

interface VulnerabilityFinding {
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';
    title: string;
    description: string;
    line?: number;
    recommendation: string;
}

@Injectable()
export class ContractScanner {

    /**
     * Scan smart contract for vulnerabilities
     */
    async scanContract(contractCode: string, language: 'rust' | 'solidity' = 'rust'): Promise<VulnerabilityFinding[]> {
        const findings: VulnerabilityFinding[] = [];

        if (language === 'rust') {
            // Scan for ink! specific vulnerabilities
            findings.push(...this.scanForRustVulnerabilities(contractCode));
        }

        return findings;
    }

    /**
     * Scan for common Rust/ink! vulnerabilities
     */
    private scanForRustVulnerabilities(code: string): VulnerabilityFinding[] {
        const findings: VulnerabilityFinding[] = [];

        // Check for unsafe arithmetic
        if (code.includes('.wrapping_add') || code.includes('.wrapping_sub')) {
            findings.push({
                severity: 'MEDIUM',
                title: 'Potential Integer Overflow',
                description: 'Using wrapping arithmetic operations can lead to unexpected behavior',
                recommendation: 'Use checked arithmetic operations (checked_add, checked_sub) instead',
            });
        }

        // Check for unchecked external calls
        if (code.includes('env.call_external')) {
            findings.push({
                severity: 'HIGH',
                title: 'Unchecked External Call',
                description: 'External calls should be carefully validated',
                recommendation: 'Implement proper error handling and return value checks',
            });
        }

        // Check for missing access control
        if (!code.includes('#[modifiers') && !code.includes('ensure!')) {
            findings.push({
                severity: 'CRITICAL',
                title: 'Missing Access Control',
                description: 'No access control mechanisms detected',
                recommendation: 'Implement proper access control using modifiers or ensure! macro',
            });
        }

        // Check for reentrancy vulnerabilities
        if (code.includes('self.env().transfer')) {
            findings.push({
                severity: 'HIGH',
                title: 'Potential Reentrancy',
                description: 'Value transfer detected without reentrancy guard',
                recommendation: 'Use checks-effects-interactions pattern and consider reentrancy guards',
            });
        }

        // Check for insecure randomness
        if (code.includes('random') || code.includes('block_timestamp')) {
            findings.push({
                severity: 'MEDIUM',
                title: 'Insecure Randomness',
                description: 'Potentially predictable randomness source',
                recommendation: 'Use a verifiable random function (VRF) for secure randomness',
            });
        }

        // Check for storage exhaustion
        if (code.includes('Vec::new') && !code.includes('.truncate') && !code.includes('.reserve')) {
            findings.push({
                severity: 'LOW',
                title: 'Potential Storage Exhaustion',
                description: 'Unbounded storage growth detected',
                recommendation: 'Implement size limits or pagination for collections',
            });
        }

        return findings;
    }

    /**
     * Calculate risk score based on findings
     */
    calculateRiskScore(findings: VulnerabilityFinding[]): number {
        let score = 0;

        findings.forEach(finding => {
            switch (finding.severity) {
                case 'CRITICAL':
                    score += 30;
                    break;
                case 'HIGH':
                    score += 20;
                    break;
                case 'MEDIUM':
                    score += 10;
                    break;
                case 'LOW':
                    score += 5;
                    break;
                case 'INFO':
                    score += 1;
                    break;
            }
        });

        return Math.min(score, 100);
    }
}
