/**
 * Safdo Crypto Shield - Contract Scanner Tests
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Test, TestingModule } from '@nestjs/testing';
import { ContractScanner } from './contract-scanner.service';

describe('ContractScanner', () => {
    let service: ContractScanner;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [ContractScanner],
        }).compile();

        service = module.get<ContractScanner>(ContractScanner);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('scanContract', () => {
        it('should detect integer overflow vulnerabilities', async () => {
            const rustCode = `
        pub fn transfer(amount: u128) {
          let total = amount.wrapping_add(fee);
        }
      `;

            const findings = await service.scanContract(rustCode, 'rust');

            expect(findings.length).toBeGreaterThan(0);
            expect(findings.some(f => f.title.includes('Integer Overflow'))).toBe(true);
        });

        it('should detect unchecked external calls', async () => {
            const rustCode = `
        pub fn call_external() {
          env.call_external(target);
        }
      `;

            const findings = await service.scanContract(rustCode, 'rust');

            expect(findings.some(f => f.title.includes('Unchecked External Call'))).toBe(true);
            expect(findings.some(f => f.severity === 'HIGH')).toBe(true);
        });

        it('should detect missing access control', async () => {
            const rustCode = `
        pub fn admin_function() {
          // No access control
        }
      `;

            const findings = await service.scanContract(rustCode, 'rust');

            expect(findings.some(f => f.title.includes('Access Control'))).toBe(true);
            expect(findings.some(f => f.severity === 'CRITICAL')).toBe(true);
        });

        it('should detect reentrancy vulnerabilities', async () => {
            const rustCode = `
        pub fn withdraw() {
          self.env().transfer(user, amount);
        }
      `;

            const findings = await service.scanContract(rustCode, 'rust');

            expect(findings.some(f => f.title.includes('Reentrancy'))).toBe(true);
        });

        it('should detect insecure randomness', async () => {
            const rustCode = `
        pub fn lottery() {
          let winner = random() % 100;
        }
      `;

            const findings = await service.scanContract(rustCode, 'rust');

            expect(findings.some(f => f.title.includes('Randomness'))).toBe(true);
        });

        it('should detect storage exhaustion risks', async () => {
            const rustCode = `
        pub fn add_item() {
          let items = Vec::new();
          items.push(item);
        }
      `;

            const findings = await service.scanContract(rustCode, 'rust');

            expect(findings.some(f => f.title.includes('Storage Exhaustion'))).toBe(true);
        });
    });

    describe('calculateRiskScore', () => {
        it('should calculate correct score for critical findings', () => {
            const findings: any[] = [
                { severity: 'CRITICAL', title: 'Test', description: 'Test', recommendation: 'Test' },
            ];

            const score = service.calculateRiskScore(findings);

            expect(score).toBe(30);
        });

        it('should calculate correct score for multiple findings', () => {
            const findings: any[] = [
                { title: 'A', description: 'A', severity: 'HIGH', recommendation: 'A' },    // 30
                { title: 'B', description: 'B', severity: 'MEDIUM', recommendation: 'B' },  // 20
                { title: 'C', description: 'C', severity: 'LOW', recommendation: 'C' }      // 10
            ];
            const score = service.calculateRiskScore(findings);

            expect(score).toBe(35); // 20 + 10 + 5
        });

        it('should cap score at 100', () => {
            const findings: any[] = [
                { severity: 'CRITICAL', title: '1', description: '1', recommendation: '1' }, // 30
                { severity: 'CRITICAL', title: '2', description: '2', recommendation: '2' }, // 30
                { severity: 'CRITICAL', title: '3', description: '3', recommendation: '3' }, // 30
                { severity: 'CRITICAL', title: '4', description: '4', recommendation: '4' }  // 30 = 120 total
            ];
            const score = service.calculateRiskScore(findings);

            expect(score).toBe(100);
        });
    });
});
