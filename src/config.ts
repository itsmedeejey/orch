
export const config = {
  port: process.env.PORT ?? '4000',

  // JWT
  jwtSecret: process.env.JWT_SECRET ?? 'replace-me-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',

  // bcrypt hashing rounds
  bcryptRounds: Number(process.env.BCRYPT_SALT_ROUNDS ?? 12),

  // Any other config in future:
  // nodeEnv: process.env.NODE_ENV ?? 'development',
  // redisUrl: process.env.REDIS_URL,
  // etc.
};