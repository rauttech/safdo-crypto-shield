/**
 * Safdo Crypto Shield - Application Module
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { PolkadotModule } from './modules/polkadot/polkadot.module';
import { SecurityModule } from './modules/security/security.module';
import { AuthModule } from './modules/auth/auth.module';
import { IpfsModule } from './modules/ipfs/ipfs.module';
import { PrismaService } from './common/prisma/prisma.service';

@Module({
    imports: [
        GraphQLModule.forRoot<ApolloDriverConfig>({
            driver: ApolloDriver,
            autoSchemaFile: true,
            playground: true,
            context: ({ req }) => ({ req }),
        }),
        AuthModule,
        PolkadotModule,
        SecurityModule,
        IpfsModule,
    ],
    providers: [PrismaService],
})
export class AppModule { }
