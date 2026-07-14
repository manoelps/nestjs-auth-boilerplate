import {
  Controller,
  Get,
  Inject,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { GoogleAuthGuard } from './guards/google-auth/google-auth.guard';
import { AuthService } from './auth.service';
import { Public } from './decorators/public.decorator';
import { JwtService } from '@nestjs/jwt';
import * as Express from 'express';
import jwtConfig from './config/jwt.config';
import refreshJwtConfig from './config/refresh-jwt.config';
import type { ConfigType } from '@nestjs/config';
import { ApiTags, ApiCookieAuth, ApiOperation } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { THROTTLE } from '../common/constants/throttle.constants';

interface RequestWithUser extends Express.Request {
  user: {
    id: string;
  };
}

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
    @Inject(refreshJwtConfig.KEY)
    private readonly refreshJwtConfiguration: ConfigType<
      typeof refreshJwtConfig
    >,
  ) {}

  private setAuthCookies(
    res: Express.Response,
    tokens: { accessToken: string; refreshToken: string },
  ) {
    const isProduction = process.env.NODE_ENV === 'production';

    res.cookie('access_token', tokens.accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      maxAge: this.jwtConfiguration.cookieMaxAge,
    });

    res.cookie('refresh_token', tokens.refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      path: '/api/auth/refresh',
      maxAge: this.refreshJwtConfiguration.cookieMaxAge,
    });
  }

  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Obter dados do usuário logado' })
  @Get('me')
  me(@Req() req: RequestWithUser) {
    return this.authService.me(req.user.id);
  }

  @ApiOperation({ summary: 'Renovar tokens de autenticação' })
  @Public()
  @Throttle({
    default: THROTTLE.AUTH,
  })
  @Post('refresh')
  async refresh(
    @Req() req: Express.Request,
    @Res({ passthrough: true }) res: Express.Response,
  ) {
    const cookies = req.cookies as
      Record<string, string | undefined> | undefined;
    const refreshToken = cookies?.['refresh_token'];

    if (!refreshToken) throw new UnauthorizedException('Refresh token missing');

    let userId: string;
    try {
      const payload: {
        sub: string;
      } | null = this.jwtService.decode(refreshToken);

      if (!payload?.sub) {
        throw new UnauthorizedException();
      }

      userId = payload.sub;
    } catch {
      throw new UnauthorizedException('Invalid token structure');
    }
    const tokens = await this.authService.refreshToken(userId, refreshToken);

    this.setAuthCookies(res, tokens);

    return { success: true };
  }

  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Efetuar logout limpando os cookies' })
  @Post('logout')
  async logout(
    @Req() req: RequestWithUser,
    @Res({ passthrough: true }) res: Express.Response,
  ) {
    const userId = req.user.id;

    await this.authService.signOut(userId);

    res.clearCookie('access_token');
    res.clearCookie('refresh_token', { path: '/api/auth/refresh' });

    return { message: 'Logout realizado com sucesso' };
  }

  @Public()
  @UseGuards(GoogleAuthGuard)
  @Get('google')
  googleLogin() {
    return { message: 'Redirecting to Google authentication' };
  }

  @Public()
  @UseGuards(GoogleAuthGuard)
  @Get('google/callback')
  async googleCallback(
    @Req() req: RequestWithUser,
    @Res() res: Express.Response,
  ) {
    const tokens = await this.authService.login(req.user.id);

    this.setAuthCookies(res, tokens);

    const frontendUrl = process.env.FRONTEND_URL;
    if (!frontendUrl) throw new Error('FRONTEND_URL is not defined');

    return res.redirect(frontendUrl);
  }
}
