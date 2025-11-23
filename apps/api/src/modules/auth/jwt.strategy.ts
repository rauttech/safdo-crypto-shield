/**
 * Safdo Crypto Shield - JWT Strategy
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from './auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private authService: AuthService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET || 'safdo-secret-key-change-in-production',
        });
    }

    async validate(payload: any) {
        const user = await this.authService.validateToken(payload.token);
        if (!user) {
            throw new UnauthorizedException();
        }
        return user;
    }
}
