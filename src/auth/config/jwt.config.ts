import { registerAs } from '@nestjs/config';
import ms, { StringValue } from 'ms';

export default registerAs('jwt', () => {
  const expiresInString = process.env.JWT_EXPIRE_IN ?? '15m';

  return {
    secret: process.env.JWT_SECRET_KEY ?? '',
    expiresIn: expiresInString,
    cookieMaxAge: ms(expiresInString as StringValue),
  };
});
