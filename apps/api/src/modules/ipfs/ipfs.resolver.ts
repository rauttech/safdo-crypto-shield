/**
 * Safdo Crypto Shield - IPFS GraphQL Resolver
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { IpfsService } from './ipfs.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Resolver()
export class IpfsResolver {
    constructor(private ipfsService: IpfsService) { }

    @Mutation(() => IpfsUploadResult)
    @UseGuards(JwtAuthGuard)
    async uploadToIPFS(
        @Args('content') content: string,
        @Args('filename') filename: string,
    ) {
        const cid = await this.ipfsService.uploadFile(content, filename);
        return {
            cid,
            url: this.ipfsService.getGatewayUrl(cid),
        };
    }

    @Query(() => String)
    getGatewayUrl(@Args('cid') cid: string) {
        return this.ipfsService.getGatewayUrl(cid);
    }
}

class IpfsUploadResult {
    cid: string;
    url: string;
}
