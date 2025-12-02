import {prisma} from '../db/client';

export const UserRepo = {
  async create(data: {name?: string; email: string; passwordHash: string }) {
    return prisma.user.create({
      data: {
        name:data.name ?? null,
        email: data.email,
        passwordHash: data.passwordHash
      }
    });
  },

  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  async findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  }
};