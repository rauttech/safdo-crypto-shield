/**
 * Safdo Crypto Shield - Simple Wallet Service Test
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { PolkadotWalletService } from '../wallet-service';

describe('PolkadotWalletService', () => {
    let service: PolkadotWalletService;

    beforeEach(() => {
        service = new PolkadotWalletService();
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    it('should have getSelectedAccount method', () => {
        expect(service.getSelectedAccount).toBeDefined();
    });

    it('should return null when no account is selected', () => {
        const account = service.getSelectedAccount();
        expect(account).toBeNull();
    });

    it('should store selected account', () => {
        const mockAccount = {
            address: '5FHneW46xGXgs5mMX...',
            meta: { name: 'Test Account', source: 'polkadot-js' },
            type: 'sr25519' as const,
        };

        service.selectAccount(mockAccount);
        const account = service.getSelectedAccount();

        expect(account).toEqual(mockAccount);
    });
});
