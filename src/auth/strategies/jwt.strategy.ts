/* eslint-disable @typescript-eslint/no-unsafe-return */

import { isUUID } from 'class-validator';
import type { ConfigType } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import jwtConfig from '../config/jwt.config';
import { AuthJwtPayload } from '../types/auth-jwtPayload';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../auth.service';

import { Request } from 'express';

export const cookieExtractor = (req: Request): string | null => {
  if (req?.cookies) {
    return req.cookies['access_token'];
  }
  return null;
};
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
    private readonly authService: AuthService,
  ) {
    super({
      jwtFromRequest: cookieExtractor,
      secretOrKey: jwtConfiguration.secret,
      ignoreExpiration: false,
    });
  }

  async validate(payload: AuthJwtPayload) {
    if (!isUUID(payload.sub)) {
      throw new UnauthorizedException('Invalid authentication token');
    }

    return this.authService.validateJwtUser(payload.sub);
  }
}
