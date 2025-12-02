import bcrypt from 'bcrypt';
import { config } from '../config';

const SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS ?? config.bcryptRounds ?? 12);

export async function hashPassword(password: string) {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function comparePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}