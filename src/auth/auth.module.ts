import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import googleOauthConfig from './config/google-oauth.config';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { GoogleStrategy } from './strategies/google.strategy';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import refreshJwtConfig from './config/refresh-jwt.config';
import jwtConfig from './config/jwt.config';
import { JwtStrategy } from './strategies/jwt.strategy';
import { JwtAuthGuard } from './guards/jwt-auth/jwt-auth.guard.ts.guard';
import { APP_GUARD } from '@nestjs/core';
import { StringValue } from 'ms';
import { RolesGuard } from './guards/roles/roles.guard';

@Module({
  imports: [
    UsersModule,

    ConfigModule.forFeature(jwtConfig),
    ConfigModule.forFeature(refreshJwtConfig),
    ConfigModule.forFeature(googleOauthConfig),

    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const jwtOpts = configService.get<{
          secret: string;
          expiresIn: StringValue;
        }>('jwt');

        if (!jwtOpts) {
          throw new Error(
            'As configurações de JWT não foram carregadas corretamente.',
          );
        }

        return {
          secret: jwtOpts.secret,
          signOptions: {
            expiresIn: jwtOpts.expiresIn,
          },
        };
      },
    }),
  ],
  providers: [
    AuthService,
    JwtStrategy,
    GoogleStrategy,

    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
  controllers: [AuthController],
})
export class AuthModule {}
