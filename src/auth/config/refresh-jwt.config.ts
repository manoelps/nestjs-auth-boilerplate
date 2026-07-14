import { registerAs } from '@nestjs/config';
import ms, { StringValue } from 'ms';

interface RefreshJwtConfig {
  secret: string;
  expiresIn: StringValue;
  cookieMaxAge: number;
}

export default registerAs('refresh-jwt', (): RefreshJwtConfig => {
  const expiresInString =
    (process.env.REFRESH_JWT_EXPIRE_IN as StringValue) ?? '7d';

  return {
    secret: process.env.REFRESH_JWT_SECRET ?? '',
    expiresIn: expiresInString,
    cookieMaxAge: ms(expiresInString),
  };
});
