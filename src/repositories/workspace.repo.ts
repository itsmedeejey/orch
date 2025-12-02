// src/repositories/workspace.repo.ts
import { prisma } from '../db/client';

export const workspaceRepo = {
  async create(data: { name: string }) {
    return prisma.workspace.create({
      data: {
        name: data.name,
      },
    });
  },

  async findById(id: string) {
    return prisma.workspace.findUnique({
      where: { id },
    });
  },

  async findByNameForUser(userId: string, name: string) {
    return prisma.workspace.findFirst({
      where: {
        name,
        members: {
          some: {
            userId,
          },
        },
      },
    });
  },
};
