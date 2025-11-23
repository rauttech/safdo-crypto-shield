/**
 * Safdo Crypto Shield - Risk Scorer Tests
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Test, TestingModule } from '@nestjs/testing';
import { RiskScorer } from './risk-scorer.service';

describe('RiskScorer', () => {
    let service: RiskScorer;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [RiskScorer],
        }).compile();

        service = module.get<RiskScorer>(RiskScorer);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('scoreTransaction', () => {
        it('should give high score for large amounts', async () => {
            const tx = {
                from: 'addr1',
                to: 'addr2',
                amount: '150',
            };

            const score = await service.scoreTransaction(tx);

            expect(score).toBeGreaterThan(25);
        });

        it('should give medium score for moderate amounts', async () => {
            const tx = {
                from: 'addr1',
                to: 'addr2',
                amount: '75',
            };

            const score = await service.scoreTransaction(tx);

            expect(score).toBeGreaterThan(10);
            expect(score).toBeLessThan(50);
        });

        it('should give low score for small amounts', async () => {
            const tx = {
                from: 'addr1',
                to: 'addr2',
                amount: '5',
            };

            const score = await service.scoreTransaction(tx);

            expect(score).toBeLessThan(25);
        });
    });

    describe('getRiskLevel', () => {
        it('should return SAFE for low scores', () => {
            expect(service.getRiskLevel(10)).toBe('SAFE');
            expect(service.getRiskLevel(24)).toBe('SAFE');
        });

        it('should return LOW for medium-low scores', () => {
            expect(service.getRiskLevel(25)).toBe('LOW');
            expect(service.getRiskLevel(40)).toBe('LOW');
        });

        it('should return MEDIUM for medium-high scores', () => {
            expect(service.getRiskLevel(50)).toBe('MEDIUM');
            expect(service.getRiskLevel(70)).toBe('MEDIUM');
        });

        it('should return HIGH for high scores', () => {
            expect(service.getRiskLevel(75)).toBe('HIGH');
            expect(service.getRiskLevel(100)).toBe('HIGH');
        });
    });
});
