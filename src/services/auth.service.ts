import { UserRepo } from '../repositories/user.repo';
import { hashPassword, comparePassword } from '../utils/hash.util';
import { signJwt } from '../utils/jwt.util';

export const AuthService = {
  async signup( name: string , email: string, password: string) {
    const passwordHash = await hashPassword(password);
    // create user in DB
    const user = await UserRepo.create({
      name,
      email,
      passwordHash
    });
    return user;
  },

  async login(email: string, password: string) {
    const user = await UserRepo.findByEmail(email);
    if (!user) throw new Error('Invalid credentials');

    const isValid = await comparePassword(password, user.passwordHash);
    if (!isValid) throw new Error('Invalid credentials');

    // create JWT (you can embed userId and workspaceId)
    const token = signJwt({ userId: user.id, email: user.email });
    return token;
  }
};