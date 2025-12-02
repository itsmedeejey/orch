import * as jwt from 'jsonwebtoken';
import { config } from '../config';

const JWT_SECRET = process.env.JWT_SECRET ?? config.jwtSecret;
const EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? config.jwtExpiresIn ?? '7d';

export function signJwt(payload: object) {
return jwt.sign(payload, JWT_SECRET, { expiresIn: EXPIRES_IN as any });
}

export function verifyJwt(token: string) {
  return jwt.verify(token, JWT_SECRET as jwt.Secret) as any;
}
