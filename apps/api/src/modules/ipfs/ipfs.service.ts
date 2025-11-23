/**
 * Safdo Crypto Shield - IPFS Service
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Injectable } from '@nestjs/common';
import { Web3Storage } from 'web3.storage';

@Injectable()
export class IpfsService {
    private client: Web3Storage;

    constructor() {
        // Initialize Web3.Storage client
        const token = process.env.WEB3_STORAGE_TOKEN || '';
        this.client = new Web3Storage({ token });
    }

    /**
     * Upload file to IPFS
     */
    async uploadFile(content: string, filename: string): Promise<string> {
        const file = new File([content], filename);
        const cid = await this.client.put([file]);
        return cid;
    }

    /**
     * Upload security audit report to IPFS
     */
    async uploadAuditReport(scanId: string, findings: any): Promise<string> {
        const report = {
            scanId,
            findings,
            timestamp: new Date().toISOString(),
            generator: 'Safdo Crypto Shield v1.0.0',
            copyright: '© 2025 Deepak Raghunath Raut. All Rights Reserved.',
        };

        const content = JSON.stringify(report, null, 2);
        return this.uploadFile(content, `audit-${scanId}.json`);
    }

    /**
     * Get IPFS gateway URL
     */
    getGatewayUrl(cid: string): string {
        return `https://${cid}.ipfs.w3s.link`;
    }
}
